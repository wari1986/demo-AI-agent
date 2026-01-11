import ChatBotWidget from '@/components/ChatBotWidget';
import { getDemoConfig, getDemoPublicConfig, isDemoTokenValid } from '@/server/demos/registry';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ t?: string | string[] }>;
};

const normalizeToken = (token?: string | string[]) => {
  if (!token || Array.isArray(token)) return null;
  const trimmed = token.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const linkClassName =
  'inline-flex items-center justify-between rounded-full border border-white/20 px-4 py-2 ' +
  'text-sm text-white transition hover:border-white/40 hover:bg-white/10';

const InvalidDemo = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          Demo Access
        </p>
        <h1 className="mt-4 text-3xl font-semibold">
          This demo link is invalid or expired.
        </h1>
        <p className="mt-3 text-sm text-slate-300">
          Please request a fresh link from Nicolay if you need access.
        </p>
      </div>
    </main>
  );
};

const DemoPage = async (props: Props) => {
  // PROPS
  const { params, searchParams } = props;
  const { slug } = await params;
  const { t } = await searchParams;

  const demoConfig = getDemoConfig(slug);
  const token = normalizeToken(t);

  if (!demoConfig || !demoConfig.enabled || !isDemoTokenValid(demoConfig, token)) {
    return <InvalidDemo />;
  }

  const demo = getDemoPublicConfig(slug);
  if (!demo) {
    return <InvalidDemo />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center sm:hidden"
          style={{ backgroundImage: `url(${demo.heroImageMobile})` }}
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-center sm:block"
          style={{ backgroundImage: `url(${demo.heroImageDesktop})` }}
        />
      </div>
      <ChatBotWidget demo={demo} token={token} />
    </main>
  );
};

export default DemoPage;
