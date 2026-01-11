import Link from 'next/link';

import { listDemoConfigs } from '@/server/demos/registry';

type Props = {
  searchParams: Promise<{ ADMIN_TOKEN?: string | string[] }>;
};

const adminToken = process.env.ADMIN_DEMO_TOKEN?.trim();

const hasAdminToken = (token?: string | string[]) => {
  if (!adminToken) return false;
  if (!token || Array.isArray(token)) return false;
  return token.trim() === adminToken;
};

const cardClassName =
  'flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur ' +
  'sm:flex-row sm:items-center sm:justify-between';
const linkClassName =
  'inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 ' +
  'text-sm text-white transition hover:border-white/40 hover:bg-white/10';

const DemoIndexPage = async (props: Props) => {
  const { searchParams } = props;
  const { ADMIN_TOKEN } = await searchParams;

  if (!hasAdminToken(ADMIN_TOKEN)) {
    return null;
  }

  const demos = listDemoConfigs();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white sm:px-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Demo Index
          </p>
          <h1 className="mt-4 text-3xl font-semibold">Active demo routes</h1>
          <p className="mt-2 text-sm text-slate-300">
            Share only the per-demo links with clients.
          </p>
        </div>
        <div className="grid gap-4">
          {demos.map((demo) => (
            <div
              key={demo.slug}
              className={cardClassName}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {demo.enabled ? 'Enabled' : 'Disabled'}
                </p>
                <p className="mt-2 text-lg font-semibold">{demo.displayName}</p>
                <p className="text-sm text-slate-300">{demo.tagline}</p>
              </div>
              <Link
                className={linkClassName}
                href={`/d/${demo.slug}?t=${demo.demoToken}`}
              >
                Open demo
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default DemoIndexPage;
