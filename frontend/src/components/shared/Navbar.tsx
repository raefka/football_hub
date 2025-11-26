import { BookOpen, BotMessageSquare, ChartBar, Menu, UserPen, Volleyball } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { UserStore } from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { currentUser } = UserStore((state) => state as any);
  const removeCurrentUser =
    (UserStore as any).getState?.().removeCurrentUser ?? (() => {});
  const router = useRouter();
  const { state } = useRouter();
  const pathname = state.location.pathname;

  const isActive = (path: string) => pathname === path;
  const logoutMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await axios.post(
        "http://localhost:4000/api/logout",
        { id },
        {
          withCredentials: true,
        }
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Logged out successfully");
      removeCurrentUser();
      router.navigate({ to: "/" });
    },
    onError: () => {
      toast.error("Error logging out");
    },
  });
  return (
    <>
      <div className="w-[90%] mx-auto rounded-b-3xl bg-white shadow-md shadow-slate-400 md:flex justify-between p-3 hidden ">
        <div className="flex items-center gap-2">
          <span className="font-bold font-Smooch text-3xl">Football</span>
          <span className="font-semibold font-Smooch text-3xl text-green-500">
            hub
          </span>
        </div>

        {currentUser.id !== 0 ? (
          <div className="flex items-center gap-3">
            <img
              src={currentUser?.image || "/loginimage.jpg"}
              alt="profile"
              className="size-10 rounded-full"
            />
            <Button
              className="bg-red-500 hover:bg-red-600 p-2 rounded-2xl text-xl font-semibold"
              onClick={() => logoutMutation.mutate(currentUser.id)}
            >
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="p-2 rounded-2xl bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600"
            >
              Login
            </a>
            <a
              href="/signup"
              className="p-2 rounded-2xl text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100"
            >
              Sign up
            </a>
          </div>
        )}
      </div>

      <div className="block md:hidden">
        <Sheet>
          <SheetTrigger>
            <Menu />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="mb-5">
                <div className="flex items-center gap-2">
                  <span className="font-bold font-Smooch text-3xl">
                    Football
                  </span>
                  <span className="font-semibold font-Smooch text-3xl text-green-500">
                    hub
                  </span>
                </div>
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col gap-3">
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
                    isActive("/polls") && "text-green-500"
                  )}
                >
                  Polls
                </span>
              </a>
            </div>

            {currentUser.id !== 0 ? (
              <div className="flex flex-col items-center gap-3">
                <img
                  src={currentUser?.image || "/loginimage.jpg"}
                  alt="profile"
                  className="size-10 rounded-full"
                />
                <Button
                  className="bg-red-500 hover:bg-red-600 p-2 rounded-2xl text-xl font-semibold"
                  onClick={() => logoutMutation.mutate(currentUser.id)}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <a
                  href="/login"
                  className="p-2 rounded-2xl bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600"
                >
                  Login
                </a>
                <a
                  href="/signup"
                  className="p-2 rounded-2xl text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100"
                >
                  Sign up
                </a>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Navbar;
