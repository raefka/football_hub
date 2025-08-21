import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/polls")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex gap-5 w-full">
        <Sidebar />
        <div className="flex-1 w-auto flex gap-3">
          <div className="shadow-sm shadow-slate-400 bg-white  rounded-3xl w-[250px] h-fit p-6 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-3 ">
              <img
                src="/loginimage.jpg"
                alt="image"
                className="size-9 rounded-full "
              />
              <div className="flex flex-col gap-1">
                <span className="font-bold font-Smooch text-xl">
                  Raef kacem
                </span>
                <span className="text-md text-slate-400 font-Smooch font-semibold">
                  Football fan
                </span>
              </div>
            </div>
            <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
              Sports
            </span>
            <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
              Football
            </span>
            <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
              Football posts
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-3 p-6 w-[650px] h-fit bg-white shadow-sm shadow-slate-400 rounded-3xl">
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
                    2 hours ago
                  </span>
                </div>
              </div>

              <p className="font-Smooch font-nomral text-justify">
                🔥 WHAT A MATCH! to predict for this day between man city and
                man united ⚽ give your vote for this match
              </p>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Man city Win
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    65%
                  </span>
                </div>
                <Progress value={65} />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Man united Win
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    25%
                  </span>
                </div>
                <Progress value={25} />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Draw
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    10%
                  </span>
                </div>
                <Progress value={10} />
              </div>

              <Button className="bg-green-500 text-white font-bold font-Smooch text-xl p-4 rounded-xl hover:bg-green-700 w-fit">Vote</Button>
            </div>

            <div className="flex flex-col gap-3 p-6 w-[650px] h-fit bg-white shadow-sm shadow-slate-400 rounded-3xl">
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
                    2 hours ago
                  </span>
                </div>
              </div>

              <p className="font-Smooch font-nomral text-justify">
                🔥 WHAT A MATCH! to predict for this day between man city and
                man united ⚽ give your vote for this match
              </p>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Man city Win
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    65%
                  </span>
                </div>
                <Progress value={65} />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Man united Win
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    25%
                  </span>
                </div>
                <Progress value={25} />
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="font-Smooch font-semibold">
                    Draw
                  </span>
                  <span className="font-Smooch font-semibold text-cyan-500 ">
                    10%
                  </span>
                </div>
                <Progress value={10} />
              </div>

              <Button className="bg-green-500 text-white font-bold font-Smooch text-xl p-4 rounded-xl hover:bg-green-700 w-fit">Vote</Button>
            </div>
          </div>

          <div className="shadow-sm shadow-slate-400 bg-white  rounded-3xl w-[300px] h-fit p-6 flex flex-col gap-3">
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

          
        </div>
      </div>
    </div>
  );
}
