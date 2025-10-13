import { Button } from '@/components/ui/button'
import { CardCarousel } from '@/components/ui/card-carousel'
import { createFileRoute } from '@tanstack/react-router'
import { images } from '../../constants/data'
import { BookOpenText, CirclePlus, Github, Twitter } from 'lucide-react'
import Navbar from '@/components/shared/Navbar'
import { Footer } from '@/components/ui/footer'
import { FeaturesSectionWithHoverEffects } from '@/components/feature-section-with-hover-effects'
import { Typewriter } from '@/components/ui/typewriter'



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

     <div className="min-h-auto w-full flex flex-col ">
      <div className='flex flex-col md:flex-row  gap-2 items-center justify-center '>
        <span className='font-semibold text-5xl'>We offer</span>
          <Typewriter
          text={[
            "fun",
            "experience",
            "sports",
            "be alive",
            "community",
          ]}
          speed={70}
          className="text-green-500 font-semibold text-5xl"
          waitTime={1500}
          deleteSpeed={40}
          cursorChar={"_"}
        />
      </div>
        <FeaturesSectionWithHoverEffects />
    </div>

    <div className="pt-20">
      <CardCarousel
        images={images}
        autoplayDelay={2000}
        showPagination={true}
        showNavigation={true}
      />
    </div>


    <div className='w-full px-10 flex gap-8 my-4 items-center'>
      <img src='/carouselImage2.jpg' alt='img' className='w-1/2 h-[500px] object-cover rounded-3xl hidden md:block' />
      <div className='w-full flex flex-col gap-8 '>
          <div className='flex gap-2 items-center '>
              <span className='text-3xl font-bold font-Smooch'>About</span>
              <span className='text-3xl font-semibold text-green-500'>Us</span>
          </div>
          <p className='text-xl text-slate-400 font-Smooch text-justify'>Get live football match results as they happen.
              Stay informed with real-time score updates.
              Connect with fans from around the world.
              Chat, comment, and share your match reactions.
              Follow your favorite teams and players closely.
              Receive breaking football news and analysis.
              Explore in-depth match previews and reviews.
              Join lively discussions and trending fan debates.
              Share memes, highlights, and fan opinions.
              Be part of a passionate global football community.</p>

              <Button className='bg-green-500 flex gap-3 hover:bg-green-600 text-white font-Smooch p-5 w-fit'>
              <CirclePlus className='stroke-white size-4'/>
              <span className='text-white text-xl font-Smooch'>Join community</span>
              </Button>
      </div>

    </div>

    <div className="w-full">
      <Footer
        brandName="Footblall hub"
        socialLinks={[
          {
            icon: <Twitter className="h-5 w-5" />,
            href: "https://twitter.com",
            label: "Twitter",
          },
          {
            icon: <Github className="h-5 w-5" />,
            href: "https://github.com",
            label: "GitHub",
          },
        ]}
        mainLinks={[
          { href: "/products", label: "Products" },
          { href: "/about", label: "About" },
          { href: "/blog", label: "Blog" },
          { href: "/contact", label: "Contact" },
        ]}
        legalLinks={[
          { href: "/privacy", label: "Privacy" },
          { href: "/terms", label: "Terms" },
        ]}
        copyright={{
          text: "© 2025 Football hub",
          license: "All rights reserved",
        }}
      />
    </div>
    </>
  )
}