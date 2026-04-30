import Link from "next/link";
import Image from "next/image";

export function AppLogo() {
  return (
    <Link
      className="inline-flex items-center gap-2.5 text-lg font-semibold tracking-normal text-zinc-950 transition-opacity hover:opacity-80"
      href="/"
    >
      <span className="flex size-9 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm">
        <Image
          alt=""
          className="size-5 object-contain"
          height={20}
          priority
          src="/logo.svg"
          width={20}
        />
      </span>
      <span>MeetAI</span>
    </Link>
  );
}
