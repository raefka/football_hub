import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import axios from 'axios'
import { UserStore } from '../../stores/UserStore'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { GoogleLogin } from '@react-oauth/google'
import toast from 'react-hot-toast'


export const Route = createFileRoute('/signup')({
  component: RouteComponent,
})

function RouteComponent() {
    const [email, setEmail] = useState('')
      const [password, setPassword] = useState('')
      const [error, setError] = useState<string | null>(null)
      const router = useRouter();
      const {setCurrentUser} = UserStore();
      const client_id = import.meta.env.VITE_CLIENT_ID;
    
      const SignUpMutation = useMutation({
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

      const GoogleMutation = useMutation({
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
    
      const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        SignUpMutation.mutate()
      }

  return (
    <div className='w-full h-screen  flex gap-6'>
        <img src='/loginimage.jpg' alt='img' className='w-1/2 h-full object-cover rounded-r-3xl' />
        <form
        onSubmit={handleLogin}
        className="w-full md:w-1/2 h-full flex flex-col items-center gap-4 p-7"
      >
        <h1 className="text-3xl md:text-7xl font-bold font-Smooch">Create an account</h1>
        <p className="font-Smooch text-lg font-normal mb-5">We are glad to see you with us</p>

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

        <Button
          type="submit"
          disabled={SignUpMutation.isPending}
          className="w-1/2 mt-5 text-white font-bold text-lg p-4 bg-green-600 hover:bg-green-700"
        >
          {SignUpMutation.isPending ? 'Signing up...' : 'Sign up'}
        </Button>

        <GoogleLogin  onSuccess={(credentielsResponse) => {
            GoogleMutation.mutate(credentielsResponse.credential!);
            
        }}/>

        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
        </p>
          <a
            href="/login"
            className="text-green-600 hover:underline"
          >
            Login
          </a>
      </form>

    </div>
  )
}
