import { AppLogo } from "@/components/app-logo";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-zinc-50 px-4 py-10">
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <AppLogo />
        {children}
      </div>
    </main>
  );
}
