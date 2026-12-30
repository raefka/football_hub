import {
  BookOpen,
  BotMessageSquare,
  ChartBar,
  LogIn,
  LogOut,
  Menu,
  MessagesSquare,
  UserPen,
  Volleyball,
} from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { UserStore } from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useRouter } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/matches", label: "Matches", icon: Volleyball },
  { to: "/posts", label: "Posts", icon: BookOpen },
  { to: "/footballAi", label: "Football AI", icon: BotMessageSquare },
  { to: "/polls", label: "Polls", icon: ChartBar },
  { to: "/rooms", label: "Rooms", icon: MessagesSquare },
] as const;

const Navbar = () => {
  const { currentUser } = UserStore((state) => state);
  const removeCurrentUser = UserStore((state) => state.removeCurrentUser);
  const router = useRouter();
  const { state } = useRouter();
  const pathname = state.location.pathname;

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(`${path}/`);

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

  const isLoggedIn = currentUser.id !== 0;
  const fullName =
    [currentUser.firstName, currentUser.lastName].filter(Boolean).join(" ") ||
    "Football fan";

  const Logo = (
    <Link to="/matches" className="group flex items-center gap-2.5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D] shadow-[0_14px_30px_-14px_rgba(10,17,13,0.8)] transition-transform group-hover:-rotate-6">
        <Volleyball className="size-5" />
      </span>
      <span className="flex items-baseline gap-1 font-Smooch text-[1.65rem] font-extrabold leading-none tracking-tight">
        Football
        <span className="text-emerald-500">hub</span>
      </span>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-[#F4F6F0]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.5rem]">
        {Logo}

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/70 p-1.5 shadow-[0_20px_50px_-40px_rgba(5,46,22,0.4)] lg:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all",
                  active
                    ? "bg-[#0A110D] text-white shadow-[0_12px_24px_-14px_rgba(10,17,13,0.9)]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon
                  className={cn(
                    "size-4",
                    active ? "text-[#C8FF3D]" : "text-slate-400"
                  )}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {isLoggedIn ? (
          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/editProfile"
              className={cn(
                "group flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 transition-colors",
                isActive("/editProfile")
                  ? "border-[#C8FF3D] bg-[#EAF8D8]"
                  : "border-slate-200 bg-white/80 hover:border-slate-300"
              )}
            >
              <img
                src={currentUser?.image || "/loginimage.jpg"}
                alt={fullName}
                className="size-8 rounded-full object-cover ring-2 ring-[#EAF8D8]"
              />
              <span className="hidden max-w-[8rem] truncate text-sm font-bold text-slate-800 xl:block">
                {fullName}
              </span>
              <UserPen className="size-4 text-slate-400 transition-colors group-hover:text-emerald-600" />
            </Link>
            <button
              type="button"
              onClick={() => logoutMutation.mutate(currentUser.id)}
              disabled={logoutMutation.isPending}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-60"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        ) : (
          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
            >
              <LogIn className="size-4" />
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A110D] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-600"
            >
              Sign up
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
            </Link>
          </div>
        )}

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex flex-col border-slate-200 bg-[#F4F6F0] font-poppins">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                      <Volleyball className="size-4" />
                    </span>
                    <span className="font-Smooch text-2xl font-extrabold">
                      Football<span className="text-emerald-500">hub</span>
                    </span>
                  </span>
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.to);
                  return (
                    <SheetClose asChild key={item.to}>
                      <Link
                        to={item.to}
                        className={cn(
                          "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-bold transition-colors",
                          active
                            ? "bg-[#0A110D] text-white"
                            : "text-slate-600 hover:bg-white"
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-4",
                            active ? "text-[#C8FF3D]" : "text-slate-400"
                          )}
                        />
                        {item.label}
                        {active && (
                          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
                        )}
                      </Link>
                    </SheetClose>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-slate-200 pt-5">
                {isLoggedIn ? (
                  <div className="flex flex-col gap-3">
                    <SheetClose asChild>
                      <Link
                        to="/editProfile"
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3"
                      >
                        <img
                          src={currentUser?.image || "/loginimage.jpg"}
                          alt={fullName}
                          className="size-10 rounded-full object-cover ring-2 ring-[#EAF8D8]"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-Smooch text-lg font-bold leading-tight">
                            {fullName}
                          </p>
                          <p className="text-xs font-semibold text-slate-400">
                            View profile
                          </p>
                        </div>
                        <UserPen className="ml-auto size-4 text-slate-400" />
                      </Link>
                    </SheetClose>
                    <button
                      type="button"
                      onClick={() => logoutMutation.mutate(currentUser.id)}
                      disabled={logoutMutation.isPending}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-red-600 disabled:opacity-60"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    <SheetClose asChild>
                      <Link
                        to="/login"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700"
                      >
                        <LogIn className="size-4" />
                        Login
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        to="/signup"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0A110D] px-4 py-3 text-sm font-bold text-white"
                      >
                        Sign up
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
                      </Link>
                    </SheetClose>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
