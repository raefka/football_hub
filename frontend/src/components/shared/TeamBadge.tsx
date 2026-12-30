type TeamBadgeProps = {
  name: string;
  logo: string | null;
  size?: "sm" | "md" | "lg";
};

export default function TeamBadge({ name, logo, size = "md" }: TeamBadgeProps) {
  const dimension =
    size === "sm"
      ? "size-8 text-[10px]"
      : size === "lg"
        ? "size-14 text-sm"
        : "size-10 text-xs";

  return (
    <span
      className={`grid ${dimension} shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 font-extrabold text-slate-500`}
    >
      {logo ? (
        <img src={logo} alt={name} className="size-full object-contain" />
      ) : (
        name.slice(0, 2).toUpperCase()
      )}
    </span>
  );
}
