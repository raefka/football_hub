import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { Loader2, Vote as VoteIcon } from "lucide-react";
import { UserStore } from "../../../stores/UserStore";

const formSchema = z.object({
  option: z.string().min(1, "Please select an option"),
});

type AddVoteProps = {
  options: string[];
  pollId: number;
};

const AddVote = ({ options, pollId }: AddVoteProps) => {
  const { currentUser } = UserStore((state) => state);
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      option: "",
    },
  });

  const voteMutation = useMutation({
    mutationFn: async ({
      option,
      voterId,
    }: {
      option: string;
      voterId: number;
    }) => {
      const response = await axios.post(
        `http://localhost:4000/polls/vote/${pollId}`,
        { option, voterId },
        { withCredentials: true }
      );
      return response.data;
    },

    onSuccess: () => {
      toast.success("Vote added successfully");
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["polls"] });
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      setOpen(false);
    },

    onError: () => {
      toast.error("Error adding vote");
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    voteMutation.mutate({
      option: values.option,
      voterId: currentUser.id,
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-10 rounded-full bg-[#0A110D] px-5 text-sm font-bold text-white hover:bg-emerald-600">
          <VoteIcon className="size-4" />
          Vote
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-2rem)] rounded-[2rem] border-slate-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(5,46,22,0.45)] sm:max-w-[425px]">
        <DialogHeader className="text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            <VoteIcon className="size-3" />
            Cast your vote
          </span>
          <DialogTitle className="mt-1 pr-8 font-Smooch text-2xl font-extrabold tracking-tight">
            Vote
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-slate-500">
            Choose the option that you would like to vote for.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="option"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Choose an option
                  </FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="h-12 rounded-2xl border-slate-200 bg-slate-50/60 px-4 text-[15px] focus:ring-[3px] focus:ring-emerald-500/15">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-slate-200">
                        {options.map((opt, index) => (
                          <SelectItem
                            key={`${opt}-${index}`}
                            value={opt}
                            className="rounded-xl py-2.5 focus:bg-emerald-50 focus:text-emerald-800"
                          >
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="text-xs font-semibold text-red-600" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={voteMutation.isPending}
              className="h-12 w-full rounded-2xl bg-[#0A110D] text-sm font-bold text-white hover:bg-emerald-600"
            >
              {voteMutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Voting...
                </>
              ) : (
                <>
                  Submit vote
                  <VoteIcon className="size-4" />
                </>
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddVote;
