import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { UserStore } from "../../stores/UserStore";

export const Route = createFileRoute("/verification")({
  component: RouteComponent,
});

function RouteComponent() {
   const router = useRouter();
   const [otp, setOtp] = useState("");
  const { currentUser } = UserStore((state) => state);

  const verifyMutation = useMutation({
    mutationFn: async (code: string) => {
      const res = await axios.post("http://localhost:4000/email/verify", {code,userEmail: currentUser.email });
      return res.data;
    },
    onSuccess:()=>{
      toast.success("Email verified successfully!");
      router.navigate({ to: '/matches' });
    },
    onError:()=>{
      toast.error("Invalid verification code. Please try again.");
    }
  })
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col mx-auto justify-center items-center w-[550px] shadow-sm shadow-slate-600 h-fit rounded-2xl p-3 gap-4">
        <div className="w-15 h-fit p-3 rounded-full bg-slate-200">
          <Mail className="stroke-green-500" />
        </div>
        <h1 className="font-bold text-2xl">Account Verification</h1>
        <p className="text-slate-500 text-lg font-normal text-center">
          Please check your email: {currentUser.email} for a verification code.
        </p>

        <InputOTP maxLength={6} value={otp} onChange={setOtp}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>

        <Button
        onClick={() => verifyMutation.mutate(otp)}
        disabled={verifyMutation.isPending}
      >
        {verifyMutation.isPending ? "Verifying..." : "Verify Code"}
      </Button>

      {verifyMutation.isError && (
        <p className="text-red-500">{verifyMutation.error.message}</p>
      )}
      {verifyMutation.isSuccess && (
        <p className="text-green-500">Code verified ✅</p>
      )}
        <span className="text-slate-500 text-lg font-normal">Didn't receive the code ?</span>
        <a href="/" className="text-green-500 underline">Resend code</a>
      </div>
    </div>
  );
}
