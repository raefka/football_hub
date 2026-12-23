import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthShell } from "@/components/shared/AuthShell";
import { GoogleAuthButton } from "@/components/shared/GoogleAuthButton";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useSignup, useSignupGoogle } from "@/hooks/AuthHook";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";

export const Route = createFileRoute("/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const SignUpMutation = useSignup({ email, password, setError });
  const GoogleMutation = useSignupGoogle({ setError });

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    SignUpMutation.mutate();
  };

  return (
    <AuthShell
      kicker="Kick-off time"
      title="Join the loudest"
      highlight="stand."
      subtitle="Create your free account for live scores, fan threads, polls, predictions and everything in between."
      visualKicker="Your matchday starts here"
      visualHeadline="Claim your seat in the loudest stand."
      visualBlurb="Join fans from around the world. Share takes, call results before kickoff and follow every match with people who get it."
      perks={["Free to join", "Global fan community", "24/7 live updates"]}
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSignup} className="space-y-5">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <Label
            htmlFor="email"
            className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500"
          >
            Email address
          </Label>
          <div className="relative mt-2">
            <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-14 rounded-2xl border-slate-200 bg-slate-50/60 pl-11 pr-4 text-[15px] placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-emerald-500/15"
            />
          </div>
        </div>

        <div>
          <Label
            htmlFor="password"
            className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500"
          >
            Password
          </Label>
          <div className="relative mt-2">
            <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={10}
              className="h-14 rounded-2xl border-slate-200 bg-slate-50/60 pl-11 pr-12 text-[15px] placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-emerald-500/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            At least 10 characters — make it a tough one to save.
          </p>
        </div>

        <Button
          type="submit"
          disabled={SignUpMutation.isPending}
          className="group h-14 w-full rounded-2xl bg-[#0A110D] text-base font-bold text-white hover:bg-emerald-600 disabled:opacity-70"
        >
          {SignUpMutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              Create my account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </Button>

        <div className="flex items-center gap-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          or continue with
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <GoogleAuthButton
          onCredential={(credential) => {
            setError(null);
            GoogleMutation.mutate(credential);
          }}
        />
      </form>
    </AuthShell>
  );
}
