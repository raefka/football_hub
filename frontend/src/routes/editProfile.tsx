import Navbar from "@/components/shared/Navbar";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import {
  ArrowUpRight,
  BookOpen,
  BotMessageSquare,
  Camera,
  ChartBar,
  Check,
  KeyRound,
  Loader2,
  Mail,
  MessageCircle,
  MessagesSquare,
  Save,
  ShieldCheck,
  ShieldX,
  Sparkles,
  Star,
  Trash2,
  UserPen,
  Users,
  Volleyball,
} from "lucide-react";
import { isAuthenticated } from "@/lib/utils";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { UserStore } from "../../stores/UserStore";
import UploadWidget from "@/components/uploadWidget";
import PostsTable from "@/components/shared/PostsTable";
import { useDeleteUserMutation, useEditUserMutation } from "@/hooks/UserHook";

export const ProfileSchema = z.object({
  first_Name: z.string().min(2).max(20),
  last_Name: z.string().min(2).max(20),
  email: z.string().email(),
  password: z.string().min(8).max(20),
  image: z.string().optional(),
});

export const Route = createFileRoute("/editProfile")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

const navItems = [
  { to: "/matches", label: "Matches", icon: Volleyball },
  { to: "/editProfile", label: "Profile", icon: UserPen },
  { to: "/posts", label: "Posts", icon: BookOpen },
  { to: "/footballAi", label: "Football AI", icon: BotMessageSquare },
  { to: "/polls", label: "Polls", icon: ChartBar },
  { to: "/rooms", label: "Rooms", icon: MessagesSquare },
] as const;

const tickerWords = [
  "Own your badge",
  "Your fan story",
  "One profile",
  "All the action",
  "Edit anytime",
  "Show your colours",
];

const inputClasses =
  "h-12 w-full rounded-2xl border-slate-200 bg-slate-50/60 px-4 text-[15px] placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-emerald-500/15";

const labelClasses =
  "text-xs font-bold uppercase tracking-[0.14em] text-slate-500";

function HubNav() {
  return (
    <nav className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <p className="px-2.5 pb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
        Explore the hub
      </p>
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.to === "/editProfile";
          return (
            <Link
              key={item.to}
              to={item.to}
              className={
                isActive
                  ? "flex items-center gap-3 rounded-2xl bg-[#0A110D] px-3.5 py-3 text-sm font-bold text-white"
                  : "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              }
            >
              <Icon
                className={
                  isActive ? "size-4 text-[#C8FF3D]" : "size-4 text-slate-400"
                }
              />
              {item.label}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function ProfilePreview() {
  const { currentUser } = UserStore((state) => state);
  const fullName =
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(" ") ||
    "Football fan";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[#C8FF3D]/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#C8FF3D] text-[#07100A]">
              <UserPen className="size-4" />
            </span>
            <div>
              <p className="font-Smooch text-lg font-bold leading-none">
                Fan profile
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                Your public identity
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Preview
          </span>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B120E]/90 p-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <img
              src={currentUser?.image || "/loginimage.jpg"}
              alt="profile"
              className="size-14 rounded-2xl object-cover ring-2 ring-[#C8FF3D]/50"
            />
            <div className="min-w-0">
              <p className="truncate font-Smooch text-lg font-bold leading-tight">
                {fullName}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
                {currentUser?.email || "Football fan"}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#C8FF3D] px-3 py-1 text-[11px] font-bold text-[#07100A]">
              Sports
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/75">
              Football
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/75">
              Fan
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] font-semibold text-white/45">
            <Users className="size-3.5 text-[#C8FF3D]" />
            Fan profile · visible across the hub
          </div>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
          <Check className="size-3.5 text-[#C8FF3D]" />
          You can update your details at any time.
        </p>
      </div>
    </motion.div>
  );
}

function AccountStatusCard() {
  const { currentUser } = UserStore((state) => state);
  const providerLabel =
    currentUser.provider === "self"
      ? "Email & password"
      : currentUser.provider === "google"
      ? "Google sign-in"
      : currentUser.provider || "Email & password";

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
        <Sparkles className="size-3" />
        Account status
      </span>
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-3.5 py-3">
          <span
            className={
              currentUser.isVerified
                ? "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 ring-1 ring-slate-100"
                : "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-amber-600 ring-1 ring-slate-100"
            }
          >
            {currentUser.isVerified ? (
              <ShieldCheck className="size-4" />
            ) : (
              <ShieldX className="size-4" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Verification
            </p>
            <p className="truncate text-sm font-semibold text-slate-700">
              {currentUser.isVerified ? "Verified account" : "Not verified yet"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-3.5 py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 ring-1 ring-slate-100">
            <Mail className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Email
            </p>
            <p className="truncate text-sm font-semibold text-slate-700">
              {currentUser.email || "—"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-3.5 py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 ring-1 ring-slate-100">
            <KeyRound className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Sign-in method
            </p>
            <p className="truncate text-sm font-semibold text-slate-700">
              {providerLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RouteComponent() {
  const { currentUser } = UserStore((state) => state);
  const [image, setImage] = useState(currentUser.image || "");

  const form = useForm<z.infer<typeof ProfileSchema>>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      first_Name: currentUser.firstName,
      last_Name: currentUser.lastName,
      email: currentUser.email,
      password: "",
      image: currentUser.image,
    },
  });

  const DeleteMutation = useDeleteUserMutation(currentUser.id);

  const formMutation = useEditUserMutation(currentUser.id);

  useEffect(() => {
    if (image) {
      form.setValue("image", image);
    }
  }, [image]);

  function onSubmit(values: z.infer<typeof ProfileSchema>) {
    formMutation.mutate(values);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F6F0] font-poppins text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden bg-[#070C09] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
          <div className="absolute right-[-10%] top-[-20%] h-[34rem] w-[34rem] rounded-full bg-[#C8FF3D]/15 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF3D]" />
                </span>
                Your fan profile · make it yours
              </div>

              <h1 className="mt-6 font-Smooch text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-6xl">
                Your badge, your story,{" "}
                <span className="text-[#C8FF3D]">your stands.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Keep your fan identity sharp. Update your photo, name and login
                details so the community knows exactly who is backing their
                club.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Fan identity", "Photo & details", "Account security"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
                    >
                      <Check className="size-3.5 text-[#C8FF3D]" />
                      {tag}
                    </span>
                  )
                )}
              </div>
            </motion.div>

            <ProfilePreview />
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 bg-[#C8FF3D] py-3 text-[#07100A]">
          <div className="flex w-max animate-marquee items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center"
                aria-hidden={copy === 1}
              >
                {tickerWords.map((word) => (
                  <span
                    key={word}
                    className="flex items-center gap-6 px-6 text-xs font-extrabold uppercase tracking-[0.28em] sm:text-sm"
                  >
                    {word}
                    <Star className="size-3.5 fill-[#07100A]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.to === "/editProfile";
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  isActive
                    ? "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A110D] px-4 py-2 text-xs font-bold text-white"
                    : "inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
                }
              >
                <Icon
                  className={
                    isActive ? "size-3.5 text-[#C8FF3D]" : "size-3.5 text-slate-400"
                  }
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px]">
          <aside className="hidden lg:block">
            <div className="sticky top-6 flex flex-col gap-4">
              <HubNav />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0A110D] p-5 text-white shadow-[0_24px_60px_-40px_rgba(10,17,13,0.8)]">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C8FF3D]/20 blur-2xl" />
                <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
                  <ShieldCheck className="size-5" />
                </span>
                <p className="relative mt-3 font-Smooch text-xl font-bold leading-tight">
                  Make it yours.
                </p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/60">
                  A clear photo and a real name help the stands put a face to
                  the take.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Profile settings
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Edit your profile
                </h2>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500 sm:inline-flex">
                <Sparkles className="size-3.5 text-emerald-600" />
                {currentUser.provider === "self"
                  ? "Email account"
                  : "Social account"}
              </span>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
                  <div className="flex flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                        <Camera className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-Smooch text-2xl font-bold leading-tight">
                          Profile photo
                        </h3>
                        <p className="text-sm text-slate-500">
                          Put a face to your takes.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col items-center gap-4">
                      <FormField
                        control={form.control}
                        name="image"
                        render={() => (
                          <FormItem className="flex flex-col items-center">
                            <FormLabel className="sr-only">
                              Profile image
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <img
                                  src={image || "/loginimage.jpg"}
                                  alt="profile"
                                  className="size-40 rounded-full object-cover shadow-[0_24px_50px_-24px_rgba(5,46,22,0.5)] ring-4 ring-[#EAF8D8]"
                                />
                                <span className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-[#0A110D] text-[#C8FF3D] ring-4 ring-white">
                                  <Camera className="size-4" />
                                </span>
                              </div>
                            </FormControl>
                            <FormMessage className="text-xs font-semibold text-red-600" />
                          </FormItem>
                        )}
                      />

                      <div className="flex flex-col items-center gap-2">
                        <UploadWidget
                          uwConfig={{
                            multiple: false,
                            cloudName: "dxurkrqmb",
                            uploadPreset: "anihub",
                          }}
                          setImage={setImage}
                          type="one"
                          className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF8D8] p-0 text-emerald-700 shadow-none transition-colors hover:bg-[#C8FF3D] hover:text-[#07100A]"
                        />
                        <p className="text-center text-xs font-semibold text-slate-400">
                          Tap the icon to pick a new photo
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-red-500">
                        <Trash2 className="size-3.5" />
                        Danger zone
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">
                        Deleting your account removes your profile, posts and
                        votes for good.
                      </p>
                      <Button
                        type="button"
                        disabled={DeleteMutation.isPending}
                        onClick={() => DeleteMutation.mutate()}
                        className="mt-3 h-10 w-full rounded-full border border-red-200 bg-red-50 px-4 text-xs font-bold text-red-600 hover:bg-red-100 hover:text-red-700 disabled:opacity-50"
                      >
                        {DeleteMutation.isPending ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Deleting...
                          </>
                        ) : (
                          <>
                            <Trash2 className="size-4" />
                            Delete account
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-col rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)] sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                          <UserPen className="size-5" />
                        </span>
                        <div>
                          <h3 className="font-Smooch text-2xl font-bold leading-tight">
                            Profile information
                          </h3>
                          <p className="text-sm text-slate-500">
                            The details the stands see.
                          </p>
                        </div>
                      </div>

                      {currentUser.isVerified ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                          <ShieldCheck className="size-3.5" />
                          Account verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-700">
                          <ShieldX className="size-3.5" />
                          Not verified
                        </span>
                      )}
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="first_Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelClasses}>
                              First name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="First name"
                                {...field}
                                className={inputClasses}
                              />
                            </FormControl>
                            <FormMessage className="text-xs font-semibold text-red-600" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="last_Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelClasses}>
                              Last name
                            </FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Last name"
                                {...field}
                                className={inputClasses}
                              />
                            </FormControl>
                            <FormMessage className="text-xs font-semibold text-red-600" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className={labelClasses}>
                              Email
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="Email"
                                {...field}
                                className={inputClasses}
                              />
                            </FormControl>
                            <FormMessage className="text-xs font-semibold text-red-600" />
                          </FormItem>
                        )}
                      />

                      {currentUser.provider === "self" && (
                        <FormField
                          control={form.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className={labelClasses}>
                                Password
                              </FormLabel>
                              <FormControl>
                                <Input
                                  type="password"
                                  placeholder="New password"
                                  {...field}
                                  className={inputClasses}
                                />
                              </FormControl>
                              <FormMessage className="text-xs font-semibold text-red-600" />
                            </FormItem>
                          )}
                        />
                      )}
                    </div>

                    {!currentUser.isVerified && (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3">
                        <p className="flex items-center gap-2 text-sm font-semibold text-amber-800">
                          <Mail className="size-4 shrink-0" />
                          Your email isn't verified yet.
                        </p>
                        <Button
                          type="button"
                          className="h-9 rounded-full bg-amber-500 px-4 text-xs font-bold text-white hover:bg-amber-600"
                        >
                          Verify email
                        </Button>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                      <p className="text-xs font-medium text-slate-400">
                        Changes are saved to your account straight away.
                      </p>
                      <Button
                        type="submit"
                        disabled={formMutation.isPending}
                        className="h-11 rounded-full bg-[#0A110D] px-6 text-sm font-bold text-white hover:bg-emerald-600 disabled:opacity-50"
                      >
                        {formMutation.isPending ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="size-4" />
                            Save changes
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </form>
            </Form>

            <section className="mt-4 flex flex-col gap-5">
              <div className="flex items-end justify-between gap-4 px-1">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Your activity
                  </span>
                  <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                    My posts
                  </h2>
                </div>
              </div>
              <PostsTable id={currentUser.id} />
            </section>
          </main>

          <aside className="hidden flex-col gap-5 xl:flex">
            <AccountStatusCard />

            <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A110D] p-5 text-white shadow-[0_28px_70px_-40px_rgba(7,16,10,0.8)]">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8FF3D]">
                  <Star className="size-3 fill-[#C8FF3D]" />
                  Fan code
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#C8FF3D]/15 text-[#C8FF3D]">
                  <Check className="size-4" />
                </span>
              </div>
              <h3 className="mt-3 font-Smooch text-2xl font-extrabold leading-tight">
                Your badge, your story.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Every name and photo adds to the community. Keep it real, keep
                it respectful.
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <img
                  src="/Fifa.png"
                  alt="Football is fair game"
                  className="h-40 w-full object-cover"
                />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                <MessageCircle className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Share a fresh take
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Your profile is set. Head back to the fan zone and join the
                conversation.
              </p>
              <Button
                asChild
                className="mt-4 h-auto w-fit rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
              >
                <Link to="/posts">
                  Open the fan feed
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
