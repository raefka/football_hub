import { cn } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
import { ArrowLeft, Volleyball } from "lucide-react";
import { useState } from "react";

const Sidebar = () => {
  const [expanding, setExpanding] = useState(true);
  const { state } = useRouter();
  const pathname = state.location.pathname;

  const isActive = (path: string) => pathname === path;

  return (
    <div
      className={cn(
        "bg-white shadow-xl rounded-r-3xl  h-screen relative transition-all duration-700 ease-in-out",
        expanding ? "w-1/4 p-8" : "w-20 p-5 "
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
        href="/about"
        className={cn(
          "flex gap-3 items-center mt-8 p-2 rounded-lg transition-colors",
          isActive("/about") && " border-l-4 border-green-500"
        )}
      >
        <Volleyball
          className={cn(
            "shrink-0 size-6",
            isActive("/about") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/about") && "text-green-500"
          )}
        >
          Matches
        </span>
      </a>

      
      <a
        href="/profile"
        className={cn(
          "flex gap-3 items-center mt-4 p-2 rounded-lg transition-colors",
          isActive("/profile") && " border-l-4 border-green-500"
        )}
      >
        <Volleyball
          className={cn(
            "shrink-0 size-6",
            isActive("/profile") && "stroke-green-500"
          )}
        />
        <span
          className={cn(
            "text-2xl font-bold font-Smooch transition-opacity",
            expanding ? "opacity-100" : "opacity-0",
            isActive("/profile") && "text-green-500"
          )}
        >
          Profile
        </span>
      </a>
    </div>
  );
};

export default Sidebar;
