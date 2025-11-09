import { Button } from '../ui/button'

const Friends = () => {
  return (
   <div className="shadow-sm shadow-slate-400 bg-white  rounded-3xl w-[300px] h-fit p-6 hidden lg:flex flex-col gap-3 ">
            <span className="font-semibold font-Smooch text-xl">
              Suggested for you
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 ">
                <img
                  src="/loginimage.jpg"
                  alt="image"
                  className="size-9 rounded-full "
                />
                <div className="flex flex-col">
                  <span className="font-bold font-Smooch text-xl">
                    Raef kacem
                  </span>
                  <span className="text-md text-slate-400 font-Smooch font-semibold">
                    Football fan
                  </span>
                </div>
              </div>
              <Button className="shadow-sm shadow-slate-300 bg-white hover:bg-white text-black font-Smooch">
                Follow
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 ">
                <img
                  src="/loginimage.jpg"
                  alt="image"
                  className="size-9 rounded-full "
                />
                <div className="flex flex-col">
                  <span className="font-bold font-Smooch text-xl">
                    Raef kacem
                  </span>
                  <span className="text-md text-slate-400 font-Smooch font-semibold">
                    Football fan
                  </span>
                </div>
              </div>
              <Button className="shadow-sm shadow-slate-300 bg-white hover:bg-white text-black font-Smooch">
                Follow
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 ">
                <img
                  src="/loginimage.jpg"
                  alt="image"
                  className="size-9 rounded-full "
                />
                <div className="flex flex-col">
                  <span className="font-bold font-Smooch text-xl">
                    Raef kacem
                  </span>
                  <span className="text-md text-slate-400 font-Smooch font-semibold">
                    Football fan
                  </span>
                </div>
              </div>
              <Button className="shadow-sm shadow-slate-300 bg-white hover:bg-white text-black font-Smooch">
                Follow
              </Button>
            </div>
          </div>
  )
}

export default Friends