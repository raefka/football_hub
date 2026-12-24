import { Sparkles } from "lucide-react";
import { UserStore } from "../../../stores/UserStore";

const UserInfo = () => {
  const { currentUser } = UserStore((state) => state);
  const fullName =
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(" ") ||
    "Football fan";

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
        <Sparkles className="size-3" />
        Your fan card
      </span>
      <div className="mt-4 flex items-center gap-3.5">
        <img
          src={currentUser?.image || "/loginimage.jpg"}
          alt="profile"
          className="size-14 shrink-0 rounded-2xl object-cover ring-2 ring-[#EAF8D8]"
        />
        <div className="min-w-0">
          <p className="truncate font-Smooch text-xl font-bold leading-tight">
            {fullName}
          </p>
          <p className="text-sm text-slate-500">Football enthusiast</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="rounded-full bg-[#0A110D] px-3.5 py-1.5 text-xs font-bold text-[#C8FF3D]">
          Sports
        </span>
        <span className="rounded-full border border-[#C8FF3D]/60 bg-[#EAF8D8] px-3.5 py-1.5 text-xs font-bold text-emerald-700">
          Football
        </span>
        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
          Football polls
        </span>
      </div>
    </div>
  );
};

export default UserInfo;
