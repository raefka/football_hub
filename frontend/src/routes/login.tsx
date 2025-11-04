import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";
import { UserStore, type User } from "../../stores/UserStore";
import { GoogleLogin } from "@react-oauth/google";

export const Route = createFileRoute("/login")({
  component: App,
});

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setCurrentUser } = UserStore();
  const client_id = import.meta.env.VITE_CLIENT_ID;

  const googleLoginMutation = useMutation({
    mutationFn: async (credential: string) => {
      const res = await axios.post(
        "http://localhost:4000/api/login/google",
        { credential, client_id },
        { withCredentials: true }
      );

      return res.data;
    },
    onSuccess: (data) => {
      setCurrentUser(data.user);
      if (data.user.role === "admin") {
        router.navigate({ to: "/admin" });
      } else {
        router.navigate({ to: '/matches' });
      }

      console.log("Login successful", data);
    },
    onError: (error: string) => {
      const err = error || "Login failed";
      setError(err);
    },
  });

  const loginMutation = useMutation({
    mutationFn: async () => {
      const res = await axios.post(
        "http://localhost:4000/api/login",
        { email, password },
        { withCredentials: true }
      );
      return res.data;
    },
    onSuccess: (data) => {
      setCurrentUser(data.user);
      if (data.user.role === "admin") {
        router.navigate({ to: "/admin" });
      } else {
        router.navigate({ to: "/matches" });
      }

      console.log("Login successful", data);
    },
    onError: (error: string) => {
      const err = error || "Login failed";
      setError(err);
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate();
  };

  return (
    <div className="w-full h-screen flex p-6 items-center gap-4 ">
      {/* <img src="/greenSplash.jpg" alt="img" className="size-20 absolute left-0 bottom-9" /> */}
      <form
        onSubmit={handleLogin}
        className="w-full md:w-1/2 h-full flex flex-col items-center gap-4 p-7"
      >
        <h1 className="text-3xl md:text-7xl font-bold font-Smooch">Welcome</h1>
        <p className="font-Smooch text-lg font-normal mb-5">
          We are glad to see you back with us
        </p>

        {error && <p className="text-red-500">{error}</p>}

        <div className="group relative min-w-[300px]">
          <label className="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm text-muted-foreground/70 transition-all group-focus-within:top-0 group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground">
            <span className="inline-flex bg-background px-2">Email</span>
          </label>
          <Input
            type="email"
            placeholder=""
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="group relative min-w-[300px]">
          <label className="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm text-muted-foreground/70 transition-all group-focus-within:top-0 group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground">
            <span className="inline-flex bg-background px-2">Password</span>
          </label>
          <Input
            type="password"
            placeholder=""
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <GoogleLogin
          onSuccess={(credentielsResponse) => {
            googleLoginMutation.mutate(credentielsResponse.credential!);
          }}
        />

        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="w-1/2 mt-5 text-white font-bold text-lg p-4 bg-green-600 hover:bg-green-700"
        >
          {loginMutation.isPending ? "Logging in..." : "Login"}
        </Button>
        <p className="text-sm text-muted-foreground">Don't have an account? </p>
        <a href="/signup" className="text-green-600 hover:underline">
          Sign up
        </a>
      </form>

      <img
        src="/loginimage.jpg"
        alt="Login Visual"
        className="w-1/2 h-full hidden md:block object-cover rounded-2xl hover:skew-y-2"
      />
    </div>
  );
}
