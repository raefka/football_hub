import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";


interface PollCardProps {
  content: string;
  created_At: string;
  options: string[];
}

export default function PollCard({  content, created_At, options }: PollCardProps) {
  return (
    <div className="flex flex-col gap-3 p-6 w-[650px] bg-white shadow-sm shadow-slate-400 rounded-3xl">
      <div className="flex items-center gap-3">
        <img src="/loginimage.jpg" alt="image" className="size-9 rounded-full" />
        <div className="flex flex-col">
          <span className="font-bold font-Smooch text-xl">raef</span>
          <span className="text-md text-slate-400 font-Smooch font-semibold">
            {created_At}
          </span>
        </div>
      </div>

      <p className="font-Smooch font-normal text-justify">{content}</p>

      {options.map((opt, index) => (
        <div className="flex flex-col gap-1" key={index}>
          <div className="flex justify-between">
            <span className="font-Smooch font-semibold">{opt}</span>
            <span className="font-Smooch font-semibold text-cyan-500">
              70%
            </span>
          </div>
          <Progress value={70} />
        </div>
      ))}

      <Button className="bg-green-500 text-white font-bold font-Smooch text-xl p-4 rounded-xl hover:bg-green-700 w-fit">
        Vote
      </Button>
    </div>
  );
}
