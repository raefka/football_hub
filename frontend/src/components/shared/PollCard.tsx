import { Progress } from "@/components/ui/progress";
import AddVote from "./AddVote";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";

interface PollCardProps {
  pollId: number;
  content: string;
  created_At: string;
  expire: boolean;
  options: string[];
  optionsCount?: { [key: string]: number };
}

export default function PollCard({
  pollId,
  content,
  created_At,
  expire,
  options,
  optionsCount = {},
}: PollCardProps) {
  return (
    <div className="flex flex-col gap-3 p-6 max-w-[650px] bg-white shadow-sm shadow-slate-400 rounded-3xl">
      <div className="flex items-center gap-3">
        <img src="/loginimage.jpg" alt="image" className="size-9 rounded-full" />
        <div className="flex flex-col">
          <span className="font-bold font-Smooch text-xl">raef</span>
          <span className="text-md text-slate-400 font-Smooch font-semibold">
            Created At: {formatDate(created_At)}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <p className="font-Smooch font-normal text-justify">{content}</p>

      {expire ? (
        <div className="flex flex-col gap-3">
          {Object.entries(optionsCount).map(([option, value]) => (
            <div className="flex flex-col gap-1" key={option}>
              <div className="flex justify-between">
                <span className="font-Smooch font-semibold">{option}</span>
                <span className="font-Smooch font-semibold text-cyan-500">
                  {value}%
                </span>
              </div>
              <Progress value={value} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {options.map((opt, index) => (
            <div className="flex flex-col gap-1" key={index}>
              <span className="font-Smooch font-semibold">{opt}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 mt-3">
        <AddVote options={options} pollId={pollId} />
        <Button className="bg-orange-500 p-2 rounded-2xl font-bold text-md">
          Expire
        </Button>
      </div>
    </div>
  );
}
