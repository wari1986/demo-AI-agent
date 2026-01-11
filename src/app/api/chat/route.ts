import { generateText } from 'ai';
import { NextResponse } from 'next/server';

import type { ChatBotAgentMessage } from '@/types';
import { registry } from '@/lib/ai-config';
import { getDemoConfig, isDemoTokenValid } from '@/server/demos/registry';
import { consumeDailyLimit, consumeRateLimit } from '@/server/limits/store';

export const runtime = 'nodejs';

const getClientIp = (request: Request) => {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip') ?? 'unknown';
};

const normalizeToken = (value: unknown) => {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const getRequestToken = (request: Request, body: Record<string, unknown>) => {
  const headerToken = normalizeToken(request.headers.get('x-demo-token'));
  const bodyToken = normalizeToken(body.token ?? body.t);
  return bodyToken ?? headerToken;
};

const buildLimitReply = (message: string) =>
  NextResponse.json({ reply: message }, { status: 200 });

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Normalize the untyped JSON payload into a safe lookup object.
    const bodyRecord: Record<string, unknown> =
      typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
    const slug = typeof bodyRecord.slug === 'string' ? bodyRecord.slug.trim() : '';

    if (!slug) {
      return NextResponse.json({ error: 'Missing demo slug' }, { status: 400 });
    }

    const demo = getDemoConfig(slug);
    if (!demo) {
      return NextResponse.json({ error: 'Unknown demo' }, { status: 404 });
    }

    if (!demo.enabled) {
      return NextResponse.json({ error: 'Demo is offline' }, { status: 403 });
    }

    const token = getRequestToken(request, bodyRecord);
    if (!isDemoTokenValid(demo, token)) {
      return NextResponse.json({ error: 'Invalid demo token' }, { status: 403 });
    }

    const rawMessages = Array.isArray(bodyRecord?.messages) ? bodyRecord.messages : [];
    const maxCharsPerMessage = demo.limits.maxCharsPerMessage;

    const hasOversizeMessage = rawMessages.some(
      (entry) =>
        entry?.role === 'user' &&
        typeof entry?.content === 'string' &&
        entry.content.length > maxCharsPerMessage,
    );

    if (hasOversizeMessage) {
      return buildLimitReply(
        `That message is too long. Please keep it under ${maxCharsPerMessage} characters.`,
      );
    }

    const ipAddress = getClientIp(request);
    const rateKey = `demo:${slug}:ip:${ipAddress}`;
    const dailyKey = `demo:${slug}:daily`;

    const rateResult = consumeRateLimit(rateKey, demo.limits.maxMessagesPerMinute, 60_000);
    if (!rateResult.allowed) {
      return buildLimitReply('You are sending messages too quickly. Please wait a moment.');
    }

    const dailyResult = consumeDailyLimit(dailyKey, demo.limits.maxMessagesPerDay);
    if (!dailyResult.allowed) {
      return buildLimitReply(
        'Demo quota reached. Please contact Nicolay if you want a live version.',
      );
    }

    const conversation = rawMessages
      .filter(
        (entry): entry is ChatBotAgentMessage =>
          typeof entry?.content === 'string' &&
          (entry.role === 'user' || entry.role === 'assistant'),
      )
      .map((entry) => ({
        role: entry.role,
        content: entry.content.slice(0, maxCharsPerMessage),
      }));

    const modelSelection = registry.languageModel({
      provider: typeof bodyRecord?.provider === 'string' ? bodyRecord.provider : undefined,
      model: typeof bodyRecord?.model === 'string' ? bodyRecord.model : undefined,
    });

    if ('error' in modelSelection) {
      return NextResponse.json(
        { error: modelSelection.error },
        { status: modelSelection.status },
      );
    }

    const { text } = await generateText({
      model: modelSelection.model,
      system: demo.systemPrompt,
      messages: conversation,
      maxOutputTokens: demo.limits.maxOutputTokens,
    });

    return NextResponse.json({ reply: text ?? '' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Chat concierge error', error);
    return NextResponse.json(
      { error: 'Failed to process request', details: message },
      { status: 500 },
    );
  }
}
