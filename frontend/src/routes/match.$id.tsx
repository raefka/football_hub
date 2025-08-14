import Navbar from '@/components/shared/Navbar'
import Sidebar from '@/components/shared/Sidebar'
import { createFileRoute } from '@tanstack/react-router'
import { Calendar, MapPin, Trophy } from 'lucide-react'

export const Route = createFileRoute('/match/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return (<div className="bg-slate-50 flex flex-col gap-5">
            <Navbar />
            <div className="flex gap-5 w-full">
              <Sidebar />
              <div className="flex-1 w-auto flex flex-col  gap-3 ">
                <div className="flex justify-center  gap-3">
                     <img src="/loginimage.jpg" alt="image" className="size-8 object-cover" />
                    <h1 className="font-bold font-Smooch text-2xl ">Football match -2025</h1>
                </div>
                <span className="text-lg  font-Smooch text-center">Group Stage 3 . 2025 </span>

                <div className='w-auto  min-h-[200px] bg-white shadow-sm shadow-slate-400 rounded-2xl mr-2 flex flex-col gap-2 p-4'>
                     <div className='flex justify-between'>
                        <span className='font-bold font-Smooch p-2 bg-green-200 text-green-500 rounded-xl'>FT 97'</span>
                        <span className='border border-slate-300 p-2 text-slate-600 font-Smooch rounded-3xl'>Match Finished</span>
                     </div>

                     <div className='flex flex-col gap-4 md:flex-row  md:gap-0 justify-around items-center '>
                         <div className='flex flex-col gap-1 items-center'>
                             <img src="/loginimage.jpg" alt="image" className="size-10 object-cover" />
                             <span className='font-bold font-Smooch text-xl'>Real Madrid</span>
                         </div>
                         <div className='flex flex-col gap-1 items-center'>
                             <span className='font-bold font-Smooch text-2xl'>2 - 1</span>
                             <span className='font-Smooch text-slate-600'>HT: 1 - 0</span>
                         </div>
                         <div className='flex flex-col gap-1 items-center'>
                             <img src="/loginimage.jpg" alt="image" className="size-10 object-cover" />
                             <span className='font-bold font-Smooch text-xl'>Barcelona</span>
                         </div>
                     </div>
                </div>


                <div className='w-1/3 h-fit p-6 bg-white shadow-sm shadow-slate-400 rounded-2xl flex flex-col gap-5'>
                   <span className='font-bold font-Smooch text-xl border-l-4 pl-1 border-green-500'>Match information</span>
                   <div className='flex gap-2 items-center'>
                      <MapPin />
                      <div className='flex flex-col '>
                          <span className='text-xl font-semibold font-Smooch'>Estadio Universitario F.C.</span>
                          <span className='text-slate-500 font-Smooch '>Penonomé</span>
                      </div>
                   </div>

                   <div className='flex gap-2 items-center'>
                      <Calendar />
                      <div className='flex flex-col '>
                          <span className='text-xl font-semibold font-Smooch'>Match Date.</span>
                          <span className='text-slate-500 font-Smooch '>Thursday, August 14, 2025 at 01:00 AM</span>
                      </div>
                   </div>

                   <div className='flex gap-2 items-center'>
                      <Trophy />
                      <div className='flex flex-col '>
                          <span className='text-xl font-semibold font-Smooch'>Competition Round</span>
                          <span className='text-slate-500 font-Smooch '>Group Stage - 3</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>)
}
