import { Button } from '@react-email/components'
import { Calendar, ShieldCheck, ShieldUser } from 'lucide-react'
import React from 'react'

const UserCard = () => {
  return (
    <div className='bg-white p-5 shadow-sm shadow-slate-400 rounded-2xl w-[300px] h-fit flex flex-col gap-3'>
        <div className='flex items-center gap-2'>
           <img
            src="/loginimage.jpg"
            alt="Login Visual"
            className="size-10 rounded-full "
            /> 
            <div className='flex flex-col gap-1'>
               <span className='font-semibold  font-Smooch text-xl'>Raef Kacem</span>
               <span className='font-normal  font-Smooch text-md'>raefkacem@gmail.com</span>
            </div>

        </div>
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-1'>
                    <ShieldUser className='stroke-green-500' />
                    <span className='font-semibold font-Smooch text-lg'>Role</span>
                </div>
                <span className='font-normal font-Smooch text-md'>Admin</span>
            </div>

            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-1'>
                    <ShieldCheck  className='stroke-green-500' />
                    <span className='font-semibold font-Smooch text-lg'>isVerifed</span>
                </div>
                <span className='font-normal font-Smooch text-md'>True</span>
            </div>

            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-1'>
                    <Calendar className='stroke-green-500' />
                    <span className='font-semibold font-Smooch text-lg'>Joined</span>
                </div>
                <span className='font-normal font-Smooch text-md'>2024-01-25</span>
            </div>

            <Button className='bg-red-500 rounded-xl text-white font-Smooch font-bold hover:bg-red-600 p-2 w-fit'>Delete</Button>
    </div>
  )
}

export default UserCard