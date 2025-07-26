import { Button } from '@/components/ui/button'
import { CardCarousel } from '@/components/ui/card-carousel'
import { createFileRoute } from '@tanstack/react-router'
import { images } from '../../constants/data'
import { BookOpenText, CirclePlus } from 'lucide-react'
import { TextScroll } from '@/components/ui/text-scroll'
import Navbar from '@/components/shared/Navbar'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  

  return (
    <>
    <Navbar />
    <div className='w-full min-h-screen flex flex-col md:flex-row p-6 items-center gap-4'>
      <div className=' w-full md:w-1/2 flex flex-col items-center gap-7'>
        <h1 className='text-3xl md:text-7xl font-extrabold font-Smooch'>Your ultimate <span className='text-green-500'>Football</span> community hub</h1>
        <p className='text-xl text-slate-400 font-Smooch'>Get live match results, connect with fellow fans, share your thoughts, and stay updated with the latest football news and discussions.</p>
        <div className='flex flex-col md:flex-row gap-4 justify-start w-full'>
            <Button className='bg-green-500 flex gap-3 hover:bg-green-600 text-white font-Smooch p-5'>
              <CirclePlus className='stroke-white size-4'/>
              <span className='text-white text-xl font-Smooch'>Join community</span>
              </Button>

              <Button className='bg-slate-500 flex gap-3 hover:bg-slate-600 text-white font-Smooch p-5'>
              <BookOpenText className='stroke-white size-4'/>
              <span className='text-white text-xl font-Smooch'>Learn more</span>
              </Button>
        </div>

        <div className='flex flex-wrap justify-center  gap-9 w-full md:justify-start'>
            <div className='flex flex-col items-center'>
                <span className='text-2xl font-bold '>+50</span>
                <span className='text-lg font-normal text-slate-400'>Active users</span>
            </div>

            <div className='flex flex-col items-center'>
                <span className='text-2xl font-bold '>+100</span>
                <span className='text-lg font-normal text-slate-400'>Posts Shared</span>
            </div>

            <div className='flex flex-col items-center'>
                <span className='text-2xl font-bold '>24/7</span>
                <span className='text-lg font-normal text-slate-400 '>Live Updates</span>
            </div>
        </div>

      </div>
      <img src='/homeImage.jpg' alt='img' className='items-center lg:items-baseline w-1/2 h-[500px]  ' />
    </div>

    <TextScroll
      className="font-display text-center text-4xl font-semibold tracking-tighter  text-black dark:text-white md:text-7xl md:leading-[5rem]"
      text="Football community hub "
      default_velocity={1}
    />

    <div className="pt-20">
      <CardCarousel
        images={images}
        autoplayDelay={2000}
        showPagination={true}
        showNavigation={true}
      />
    </div>
    </>
  )
}