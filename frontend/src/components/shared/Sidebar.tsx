import { cn } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, BotMessageSquare, ChartBar, MessagesSquare, UserPen, Volleyball } from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const [expanding, setExpanding] = useState(true);
  const { state } = useRouter();
  const pathname = state.location.pathname;

  const isActive = (path: string) => pathname === path;

  return (
    <div
      className={cn(
        "bg-white shadow-xl rounded-r-3xl  h-screen relative transition-all duration-3000 ease-out hidden md:block",
        expanding ? "w-fit p-8" : "w-20 p-5 "
      )}
    >

      <ArrowLeft
        onClick={() => setExpanding((prev) => !prev)}
        className={cn(
          "absolute top-4 -right-3 size-9 stroke-white bg-green-500 rounded-full cursor-pointer transition-transform",
          expanding ? "" : "rotate-180"
        )}
      />

      
      <a
        href="/matches"
        className={cn(
          "flex gap-3 items-center mt-8 p-2 rounded-lg transition-colors",
          isActive("/matches") && " border-l-4 border-green-500"
        )}
      >
        <Volleyball
          className={cn(
            "shrink-0 size-6",
            isActive("/matches") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/matches") && "text-green-500"
          )}
        >
          Matches
        </span>
      </a>

      
      <a
        href="/editProfile"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/editProfile") && " border-l-4 border-green-500"
        )}
      >
        <UserPen 
          className={cn(
            "shrink-0 size-6",
            isActive("/editProfile") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/editProfile") && "text-green-500"
          )}
        >
          Profile
        </span>
      </a>

      <a
        href="/posts"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/posts") && " border-l-4 border-green-500"
        )}
      >
        <BookOpen 
          className={cn(
            "shrink-0 size-6",
            isActive("/posts") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/posts") && "text-green-500"
          )}
        >
          Posts
        </span>
      </a>

      <a
        href="/footballAi"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/footballAi") && " border-l-4 border-green-500"
        )}
      >
        <BotMessageSquare 
          className={cn(
            "shrink-0 size-6",
            isActive("/footballAi") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity line-clamp-1",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/footballAi") && "text-green-500"
          )}
        >
          Football AI
        </span>
      </a>
       
       <a
        href="/polls"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/polls") && " border-l-4 border-green-500"
        )}
      >
        <ChartBar
          className={cn(
            "shrink-0 size-6",
            isActive("/polls") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity line-clamp-1",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/polls") && "text-green-500"
          )}
        >
           Polls
        </span>
      </a>

      <a
        href="/rooms"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/rooms") && " border-l-4 border-green-500"
        )}
      >
        <MessagesSquare
          className={cn(
            "shrink-0 size-6",
            isActive("/rooms") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity line-clamp-1",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/rooms") && "text-green-500"
          )}
        >
          Rooms
        </span>
      </a>

      

    </div>
  );
};

export default Sidebar;
