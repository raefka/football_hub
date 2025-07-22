import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="w-full h-screen flex p-6 items-center gap-4">
      <div className='w-full md:w-1/2 h-full flex flex-col  items-center gap-4 p-7 '>
      <h1 className='text-3xl md:text-7xl font-bold font-Smooch'>Welcome</h1>
      <p className='font-Smooch text-lg font-normal mb-5'>We are glad to see you back with us</p>
        <div className="group relative min-w-[300px]">
      <label
        className="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm text-muted-foreground/70 transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium has-[+input:not(:placeholder-shown)]:text-foreground"
      >
        <span className="inline-flex bg-background px-2">Email</span>
      </label>
      <Input type="email" placeholder="" />
    </div>

     <div className="group relative min-w-[300px]">
      <label
        className="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm text-muted-foreground/70 transition-all group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs group-focus-within:font-medium group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:pointer-events-none has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs has-[+input:not(:placeholder-shown)]:font-medium has-[+input:not(:placeholder-shown)]:text-foreground"
      >
        <span className="inline-flex bg-background px-2">Password</span>
      </label>
      <Input type="password" placeholder="" />
    </div>

    <Button className='w-1/2 mt-5 text-white font-bold text-lg p-4 bg-green-400 hover:bg-green-500'>Login</Button>
      </div>

      
      <img src="/loginimage.jpg" alt="Description" width={128} height={128} className="w-1/2 h-full hidden md:block object-cover rounded-2xl hover:skew-y-2" />
    </div>
  )
}
