import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { UserStore } from "../../stores/UserStore";
import toast from "react-hot-toast";
import { useRouter } from "@tanstack/react-router";

export function useVerification(code:string) {
    const { currentUser, setCurrentUser  } = UserStore((state) => state);
    const router = useRouter();

    return useMutation({
    mutationFn: async () => {
      const res = await axios.post("http://localhost:4000/email/verify", {code,userEmail: currentUser.email });
      return res.data;
    },
    onSuccess:()=>{
      toast.success("Email verified successfully!");
      setCurrentUser({ ...currentUser, isVerified: true });
      router.navigate({ to: '/matches' });
    },
    onError:()=>{
      toast.error("Invalid verification code. Please try again.");
    }
  })
}

export function useSignup ({email,password,setError}: {email:string,password:string, setError: React.Dispatch<React.SetStateAction<string | null>> }) {
    const {  setCurrentUser  } = UserStore((state) => state);
    const router = useRouter();

    return useMutation({
            mutationFn: async () => {
              const res = await axios.post(
                'http://localhost:4000/api/signup',
                { email, password },
                { withCredentials: true } 
              )
              return res.data
            },
            onSuccess: (data) => {
              setCurrentUser(data.user);
              toast.success('Signup successful! Please verify your email.')
              router.navigate({ to: '/verification' })
              console.log('Signup successful', data)
              
            },
            onError: (error: any) => {
              const err = error?.response?.data?.errors?.[0] || 'Sign up failed'
              setError(err)
            },
          })
    
}


export function useSignupGoogle({setError}: { setError: React.Dispatch<React.SetStateAction<string | null>> }) {
    const {  setCurrentUser  } = UserStore((state) => state);
    const router = useRouter();
    const client_id = import.meta.env.VITE_CLIENT_ID;

    return useMutation({
        mutationFn: async (credential: string) => {
          const res = await axios.post(
            'http://localhost:4000/api/signup/google',
            { credential, client_id },
            { withCredentials: true }
          )
          return res.data
        },
        onSuccess: (data) => {
          setCurrentUser(data.user);
          toast.success('Signup successful! ')
          router.navigate({ to: '/matches' })
          console.log('Signup successful', data)
          
        },
        onError: (error: any) => {
          toast.error('Signup failed')
          const err = error?.response?.data?.errors?.[0] || 'Sign up failed'
          setError(err)
        },
      }) 
}

export function useLogin({email,password,setError}: {email:string,password:string, setError: React.Dispatch<React.SetStateAction<string | null>> }){
    const {  setCurrentUser  } = UserStore((state) => state);
    const router = useRouter();

    return useMutation({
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
    onError: (error: any) => {
      const err =
        error?.response?.data?.errors?.[0] ||
        error?.response?.data?.message ||
        "Login failed";
      setError(err);
    },
  });
}


export function useLoginGoogle({setError}: { setError: React.Dispatch<React.SetStateAction<string | null>> }){
    const {  setCurrentUser  } = UserStore((state) => state);
    const router = useRouter();
    const client_id = import.meta.env.VITE_CLIENT_ID;

    return useMutation({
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
}