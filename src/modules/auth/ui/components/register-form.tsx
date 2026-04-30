"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { signOut, signUp, useSession } from "@/lib/auth-client";

function getReadableError(error: unknown) {
  if (typeof error !== "object" || error === null) {
    return "Account creation failed. Please try again.";
  }

  const maybeError = error as {
    message?: unknown;
    statusText?: unknown;
  };

  if (typeof maybeError.message === "string" && maybeError.message) {
    return maybeError.message;
  }

  if (typeof maybeError.statusText === "string" && maybeError.statusText) {
    return maybeError.statusText;
  }

  return "Account creation failed. Please try again.";
}

function getRedirectUrl(data: unknown) {
  if (typeof data !== "object" || data === null) {
    return "/";
  }

  const maybeData = data as { url?: unknown };

  return typeof maybeData.url === "string" && maybeData.url
    ? maybeData.url
    : "/";
}

export function RegisterForm() {
  const router = useRouter();
  const session = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await signUp.email({
        name,
        email,
        password,
        callbackURL: "/",
      });

      if (result.error) {
        setError(getReadableError(result.error));
        return;
      }

      router.push(getRedirectUrl(result.data));
      router.refresh();
    } catch (authError) {
      setError(getReadableError(authError));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSignOut() {
    setIsSigningOut(true);
    await signOut();
    router.push("/");
    router.refresh();
    setIsSigningOut(false);
  }

  if (session.isPending) {
    return (
      <Card className="w-full max-w-md rounded-[24px] border border-zinc-200 bg-white py-0 shadow-sm ring-0">
        <CardContent className="flex items-center gap-2 px-6 py-6 text-zinc-500">
          <Spinner />
          Checking session
        </CardContent>
      </Card>
    );
  }

  if (session.data) {
    return (
      <Card className="w-full max-w-md rounded-[24px] border border-zinc-200 bg-white py-0 shadow-sm ring-0">
        <CardHeader className="gap-2 px-6 py-6 sm:px-8">
          <CardTitle className="text-2xl font-semibold tracking-normal text-zinc-950">
            Already signed in
          </CardTitle>
          <CardDescription className="text-zinc-500">
            {session.data.user.email ?? session.data.user.name}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 px-6 pb-6 sm:flex-row sm:px-8 sm:pb-8">
          <Link
            className={buttonVariants({
              className:
                "h-11 w-full rounded-xl bg-zinc-950 text-white transition-all hover:bg-zinc-800 active:translate-y-px active:scale-[0.99]",
            })}
            href="/"
          >
            Go home
          </Link>
          <Button
            className="h-11 w-full rounded-xl border-zinc-200 transition-all active:translate-y-px active:scale-[0.99]"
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
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md rounded-[24px] border border-zinc-200 bg-white py-0 shadow-sm ring-0">
      <CardHeader className="gap-3 px-6 pt-7 pb-5 sm:px-8 sm:pt-8">
        <div className="space-y-2">
          <CardTitle className="text-3xl font-semibold tracking-normal text-zinc-950">
            Create account
          </CardTitle>
          <CardDescription className="text-sm leading-6 text-zinc-500">
            Set up your MeetAI workspace access with an email and password.
          </CardDescription>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-normal text-zinc-500">
            Account setup
          </p>
          <p className="mt-1 text-sm text-zinc-700">
            Confirm your password so your first sign-in works cleanly.
          </p>
        </div>
      </CardHeader>
      <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label className="text-zinc-800" htmlFor="name">
              Name
            </Label>
            <Input
              autoComplete="name"
              className="h-11 rounded-xl border-zinc-200 bg-zinc-50 px-3 text-sm shadow-inner shadow-zinc-200/40 transition-colors focus-visible:border-zinc-400 focus-visible:ring-zinc-950/10"
              disabled={isSubmitting}
              id="name"
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
              value={name}
            />
          </div>

          <div className="grid gap-2">
            <Label className="text-zinc-800" htmlFor="email">
              Email
            </Label>
            <Input
              autoComplete="email"
              className="h-11 rounded-xl border-zinc-200 bg-zinc-50 px-3 text-sm shadow-inner shadow-zinc-200/40 transition-colors focus-visible:border-zinc-400 focus-visible:ring-zinc-950/10"
              disabled={isSubmitting}
              id="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              required
              type="email"
              value={email}
            />
          </div>

          <div className="grid gap-2">
            <Label className="text-zinc-800" htmlFor="password">
              Password
            </Label>
            <Input
              autoComplete="new-password"
              className="h-11 rounded-xl border-zinc-200 bg-zinc-50 px-3 text-sm shadow-inner shadow-zinc-200/40 transition-colors focus-visible:border-zinc-400 focus-visible:ring-zinc-950/10"
              disabled={isSubmitting}
              id="password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              required
              type="password"
              value={password}
            />
          </div>

          <div className="grid gap-2">
            <Label className="text-zinc-800" htmlFor="confirm-password">
              Confirm password
            </Label>
            <Input
              autoComplete="new-password"
              className="h-11 rounded-xl border-zinc-200 bg-zinc-50 px-3 text-sm shadow-inner shadow-zinc-200/40 transition-colors focus-visible:border-zinc-400 focus-visible:ring-zinc-950/10"
              disabled={isSubmitting}
              id="confirm-password"
              name="confirmPassword"
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Re-enter your password"
              required
              type="password"
              value={confirmPassword}
            />
          </div>

          {error ? (
            <Alert
              className="rounded-xl border-red-200 bg-red-50 px-3 py-2 text-red-700 ring-0"
              variant="destructive"
            >
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          ) : null}

          <Button
            className="relative h-11 w-full overflow-hidden rounded-xl bg-zinc-950 text-white shadow-sm shadow-zinc-950/20 transition-all hover:bg-zinc-800 active:translate-y-px active:scale-[0.99]"
            disabled={isSubmitting}
            type="submit"
          >
            <span
              className={
                isSubmitting
                  ? "inline-flex items-center gap-2 opacity-0 transition-opacity"
                  : "inline-flex items-center gap-2 opacity-100 transition-opacity"
              }
            >
              Create account
            </span>
            <span
              className={
                isSubmitting
                  ? "absolute inset-0 inline-flex items-center justify-center gap-2 opacity-100 transition-opacity"
                  : "absolute inset-0 inline-flex items-center justify-center gap-2 opacity-0 transition-opacity"
              }
            >
              <Spinner />
              Creating account
            </span>
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link
            className="font-medium text-zinc-950 underline-offset-4 transition-colors hover:text-zinc-700 hover:underline"
            href="/sign-in"
          >
            Sign in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
