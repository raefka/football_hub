import { Check, Star } from "lucide-react";

const Friends = () => {
  return (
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
        Football is fair game.
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        Every club, every opinion, one community. Back your pick and respect
        everyone else's.
      </p>
      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <img
          src="/Fifa.png"
          alt="Football is fair game"
          className="h-40 w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Friends;
