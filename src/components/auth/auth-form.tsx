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
import { signIn, signOut, signUp, useSession } from "@/lib/auth-client";

type AuthMode = "sign-in" | "sign-up";

type AuthFormProps = {
  mode: AuthMode;
};

function getReadableError(error: unknown) {
  if (typeof error !== "object" || error === null) {
    return "Authentication failed. Please try again.";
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

  return "Authentication failed. Please try again.";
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

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const session = useSession();
  const isSignUp = mode === "sign-up";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = isSignUp
        ? await signUp.email({
            name,
            email,
            password,
            callbackURL: "/",
          })
        : await signIn.email({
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
      <Card className="w-full max-w-sm">
        <CardContent className="flex items-center gap-2 pt-2 text-muted-foreground">
          <Spinner />
          Checking session
        </CardContent>
      </Card>
    );
  }

  if (session.data) {
    return (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Already signed in</CardTitle>
          <CardDescription>
            {session.data.user.email ?? session.data.user.name}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Link className={buttonVariants({ className: "w-full" })} href="/">
            Go home
          </Link>
          <Button
            className="w-full"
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
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{isSignUp ? "Create account" : "Sign in"}</CardTitle>
        <CardDescription>
          {isSignUp
            ? "Use an email and password to start using MeetAI."
            : "Use your email and password to access MeetAI."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {isSignUp ? (
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                autoComplete="name"
                disabled={isSubmitting}
                id="name"
                name="name"
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </div>
          ) : null}

          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              autoComplete="email"
              disabled={isSubmitting}
              id="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              autoComplete={isSignUp ? "new-password" : "current-password"}
              disabled={isSubmitting}
              id="password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <Button className="w-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? (
              <>
                <Spinner />
                {isSignUp ? "Creating account" : "Signing in"}
              </>
            ) : isSignUp ? (
              "Create account"
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          {isSignUp ? "Already have an account?" : "Need an account?"}{" "}
          <Link
            className="font-medium text-foreground underline-offset-4 hover:underline"
            href={isSignUp ? "/sign-in" : "/sign-up"}
          >
            {isSignUp ? "Sign in" : "Sign up"}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
