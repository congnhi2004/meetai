"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { signOut, useSession } from "@/lib/auth-client";

export default function Home() {
  const router = useRouter();
  const session = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    await signOut();
    router.refresh();
    setIsSigningOut(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle className="text-2xl">MeetAI</CardTitle>
          <CardDescription>
            {session.isPending
              ? "Checking your session."
              : session.data
                ? "You are signed in."
                : "Sign in or create an account to continue."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {session.isPending ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Spinner />
              Loading session
            </div>
          ) : session.data ? (
            <>
              <div className="rounded-lg border bg-background px-3 py-2 text-sm">
                <p className="font-medium">Authenticated</p>
                <p className="mt-1 text-muted-foreground">
                  {session.data.user.email ?? session.data.user.name}
                </p>
              </div>
              <Button
                className="w-full sm:w-fit"
                disabled={isSigningOut}
                type="button"
                variant="outline"
                onClick={handleSignOut}
              >
                {isSigningOut ? (
                  <>
                    <Spinner />
                    Signing out
                  </>
                ) : (
                  "Sign out"
                )}
              </Button>
            </>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                className={buttonVariants({ className: "w-full sm:w-fit" })}
                href="/sign-in"
              >
                Sign in
              </Link>
              <Link
                className={buttonVariants({
                  className: "w-full sm:w-fit",
                  variant: "outline",
                })}
                href="/sign-up"
              >
                Sign up
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
