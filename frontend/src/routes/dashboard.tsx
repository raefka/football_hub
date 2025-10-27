import Info from '@/components/shared/Info'
import Navbar from '@/components/shared/Navbar'
import Sidebar from '@/components/shared/Sidebar'
import UserCard from '@/components/shared/UserCard'
import { isAuthenticated } from '@/lib/utils'
import { createFileRoute } from '@tanstack/react-router'
import { Search } from 'lucide-react'

export const Route = createFileRoute('/dashboard')({
  loader: () => isAuthenticated(),
  component: RouteComponent,
})

function RouteComponent() {
  return ( <div className="bg-slate-50 flex flex-col gap-5">
        <Navbar />
        <div className="flex gap-5 w-full">
          <Sidebar />
          <div className="flex-1 w-auto flex flex-col gap-3">
            <div className='flex flex-col gap-2'>
              <h1 className="text-3xl font-bold font-Smooch">User Management</h1>
              <p className='font-normal font-Smooch text-xl '>Manage and monitor all users in your application</p>
            </div>

            <div className='grid sm:grid-cols-2 md:grid-cols-3  xl:grid-cols-4 gap-2 '>
                <Info />
                <Info />
                <Info />
                <Info />
            </div>

            <div className='bg-white p-2  rounded-xl shadow-md shadow-slate-400 hover:shadow-green-500 flex gap-3 w-1/2'>
               <Search className='stroke-green-500' />
               <input placeholder='search for a user' className='outline-none focus:outline-none ' />
            </div>

            <div className='flex flex-wrap gap-2'>
                <UserCard />
                <UserCard />
                <UserCard />
                <UserCard />
            </div>
          </div>
        </div>
      </div>
  )
}
