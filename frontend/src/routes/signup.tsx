import { createFileRoute} from '@tanstack/react-router'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { GoogleLogin } from '@react-oauth/google'
import { useSignup, useSignupGoogle } from '@/hooks/AuthHook'


export const Route = createFileRoute('/signup')({
  component: RouteComponent,
})

function RouteComponent() {
    const [email, setEmail] = useState('')
      const [password, setPassword] = useState('')
      const [error, setError] = useState<string | null>(null)
     
    
      const SignUpMutation = useSignup({email,password,setError});
      const GoogleMutation = useSignupGoogle({setError});
    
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
