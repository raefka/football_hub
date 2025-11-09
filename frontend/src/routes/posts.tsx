import CreatePost from "@/components/shared/CreatePost";
import  Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import UserInfo from "@/components/shared/UserInfo";
import { isAuthenticated } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import { Heart, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/posts")({
  loader:() => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex gap-5 w-full">
        <Sidebar />
        <div className="flex-1 w-auto flex gap-3">
          <UserInfo/>

          <div className="flex flex-col gap-3">
            <CreatePost/>
            <div className="flex flex-col gap-4 max-w-[650px] h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2">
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
                🔥 WHAT A MATCH! Manchester City vs Arsenal ends 2-1 with a
                stunning last-minute winner! ⚽
              </p>
              <img
                src="/carouselImage2.jpg"
                alt="image"
                className="rounded-3xl w-full h-[350px] object-fill"
              />
              <div className="flex itmes-center gap-7 ml-5">
                <div className="flex itms-center gap-1">
                  <Heart className="stroke-red-500 size-6" />
                  <span className="text-red-500 font-Smooch text-lg">
                    950 Likes
                  </span>
                </div>

                <div className="flex itms-center gap-1">
                  <MessageCircle />
                  <span className="font-Smooch text-lg">12 Comments</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 max-w-[650px] h-fit bg-white rounded-3xl p-6 shadow-sm shadow-slate-400 my-2">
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
                🔥 WHAT A MATCH! Manchester City vs Arsenal ends 2-1 with a
                stunning last-minute winner! ⚽
              </p>
              <img
                src="/carouselImage2.jpg"
                alt="image"
                className="rounded-3xl w-full h-[350px] object-fill"
              />
              <div className="flex itmes-center gap-7 ml-5">
                <div className="flex itms-center gap-1">
                  <Heart className="stroke-red-500 size-6" />
                  <span className="text-red-500 font-Smooch text-lg">
                    950 Likes
                  </span>
                </div>

                <div className="flex itms-center gap-1">
                  <MessageCircle />
                  <span className="font-Smooch text-lg">12 Comments</span>
                </div>
              </div>
            </div>
          </div>

          <Friends/>
        </div>
      </div>
    </div>
  );
}
