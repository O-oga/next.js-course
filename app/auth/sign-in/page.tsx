"use client";
import Link from "next/link";
import { signIn } from "../../_lib/auth/actions";
import { toast } from "sonner";

const fieldClassName =
  "w-full rounded-full border border-solid border-line bg-background px-4 py-2.5 text-sm text-foreground duration-300 placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent";

export default function SignInPage() {

  const handleSubmit = async (formData: FormData) => {
    const result = await signIn(formData);
    if (result?.error) {
      toast.error(result.error, {
        description: "Please try again.",
      });
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center px-6 py-12">
      <section className="mx-auto w-full max-w-md rounded-3xl border border-line bg-surface px-8 py-10">
        <p className="text-sm font-medium tracking-[0.18em] text-highlight uppercase">
          Account
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
          Sign in
        </h1>
        <p className="mt-3 text-base leading-7 text-muted">
          Use your email to get back to your watchlist.
        </p>
        <form
          className="mt-8 flex flex-col gap-4"
          action={handleSubmit}
        >
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            Email
            <input
              className={fieldClassName}
              type="email"
              name="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-foreground">
            Password
            <input
              className={fieldClassName}
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button
            type="submit"
            className="mt-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-300 hover:bg-highlight hover:text-[#FFF3B0]"
          >
            Sign in
          </button>
        </form>
        <p className="mt-6 text-sm text-muted">
          No account yet?{" "}
          <Link
            href="/auth/sign-up"
            className="font-medium text-foreground underline decoration-line underline-offset-4 hover:text-highlight"
          >
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}
