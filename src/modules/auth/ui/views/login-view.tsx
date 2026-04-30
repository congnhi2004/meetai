import { LoginForm } from "@/modules/auth/ui/components/login-form";

export function LoginView() {
  return (
    <section className="w-[calc(100vw-2rem)] max-w-6xl overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] md:grid md:min-h-[620px] md:grid-cols-[1.08fr_0.92fr]">
      <aside className="hidden flex-col justify-between bg-zinc-950 p-10 text-white md:flex lg:p-12">
        <div className="space-y-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Workspace active
          </div>
          <div className="max-w-md space-y-4">
            <h1 className="text-4xl font-semibold leading-tight tracking-normal text-white">
              Sign into your meeting intelligence workspace.
            </h1>
            <p className="text-base leading-7 text-zinc-300">
              Review sessions, decisions, and follow-ups from one secured
              account.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="text-sm font-medium text-white">
                  Weekly sync summary
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  4 action items ready
                </p>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-200">
                Live
              </span>
            </div>
            <div className="mt-4 grid gap-3">
              <div className="rounded-xl bg-white/[0.06] p-3">
                <div className="h-2 w-2/3 rounded-full bg-zinc-500" />
                <div className="mt-2 h-2 w-11/12 rounded-full bg-zinc-700" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.06] p-3">
                  <p className="text-xs text-zinc-400">Decisions</p>
                  <p className="mt-2 text-2xl font-semibold text-white">8</p>
                </div>
                <div className="rounded-xl bg-white/[0.06] p-3">
                  <p className="text-xs text-zinc-400">Follow-ups</p>
                  <p className="mt-2 text-2xl font-semibold text-white">12</p>
                </div>
              </div>
            </div>
          </div>

          <p className="max-w-md text-sm leading-6 text-zinc-400">
            Your account keeps transcripts, summaries, and next steps in sync
            across every meeting.
          </p>
        </div>
      </aside>

      <div className="flex min-h-[560px] items-center justify-center bg-zinc-50/80 px-4 py-8 sm:px-8 md:min-h-full md:bg-white md:p-10 lg:p-12">
        <LoginForm />
      </div>
    </section>
  );
}
