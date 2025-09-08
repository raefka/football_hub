import { Users } from 'lucide-react'
import React from 'react'

const Info = () => {
  return (
    <div className='bg-white p-3 shadow-sm shadow-slate-400 rounded-2xl w-[250px] h-[120px] flex flex-col gap-9'>
         <div className='flex justify-between items-center'>
             <span className='font-semibold font-Smooch'>Total users</span>
             <Users className='stroke-green-500' />
         </div>
         <span className='font-bold text-2xl text-green-500'>152</span>
    </div>
  )
}

export default Info