import { Progress } from "@/components/ui/progress";
import AddVote from "./AddVote";
import { formatDate } from "@/lib/utils";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import type { user } from "types/user.type";
import { useDeletePoll, useExpiration } from "@/hooks/PollHook";
import { UserStore } from "../../../stores/UserStore";
import { Trash2 } from "lucide-react";

interface PollCardProps {
  id: number;
  content: string;
  created_At: string;
  expire: boolean;
  author:user;
  options: string[];
  votesCount?: { [key: string]: number };
  totalVotes?: number;
}

export default function PollCard({
  id,
  content,
  created_At,
  expire,
  author,
  options,
  votesCount = {},
  totalVotes = 0,
}: PollCardProps) {
  const expirationMutation = useExpiration({pollId: id});
  const deleteMutation = useDeletePoll({pollId: id});
  const { currentUser } = UserStore((state) => state);
  return (
    <div className="flex flex-col gap-3 p-6 max-w-[850px] bg-white shadow-sm shadow-slate-400 rounded-3xl">
      <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={author.image || "/loginimage.jpg"} alt="image" className="size-9 rounded-full" />
            <div className="flex flex-col">
              <span className="font-bold font-Smooch text-xl">{author.first_Name} {author.last_Name}</span>
              <span className="text-md text-slate-400 font-Smooch font-semibold">
                Created At: {formatDate(created_At)}
              </span>
            </div>
          </div>
          {!expire && currentUser.id === author.id && <Trash2 className="cursor-pointer bg-red-500 stroke-white p-2 rounded-2xl size-9" onClick={() => deleteMutation.mutate()}/>}
      </div>
    
      <p className="font-Smooch font-semibold text-justify">{content}</p>

      {expire && <span className="font-Smooch font-semibold ">Total Votes: {totalVotes}</span>}

      {expire ? (
        <div className="flex flex-col gap-3">
          {Object.entries(votesCount).map(([option, value]) => (
            <div className="flex flex-col gap-1" key={option}>
              <div className="flex justify-between">
                <span className="font-Smooch font-semibold">{option} ({value} votes)</span>
                <span className="font-Smooch font-semibold text-cyan-500">
                  {Math.ceil((value / totalVotes) * 100)}%
                </span>
              </div>
              <Progress value={Math.ceil((value / totalVotes) * 100)} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Label>Options</Label>
          {options.map((opt, index) => (
            <div className="flex flex-col gap-1" key={index}>
              <span className="font-Smooch font-semibold">{opt}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 mt-3">
        { !expire && <AddVote options={options} pollId={id} />}
        { !expire && currentUser.id === author.id && <Button className="bg-orange-500 p-2 rounded-2xl font-bold text-md" onClick={()=> expirationMutation.mutate()}>
          Expire
        </Button>}
      </div>
    </div>
  );
}
