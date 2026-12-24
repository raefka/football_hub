import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useAddPoll } from "@/hooks/PollHook";
import { CirclePlus, ListChecks, Loader2, Sparkles } from "lucide-react";

export const formSchema = z.object({
  content: z
    .string()
    .min(2, {
      message: "Content must be at least 2 characters.",
    })
    .max(500),
  option1: z
    .string()
    .min(3, { message: "Option1 must be at least 3 characters." })
    .max(100),
  option2: z
    .string()
    .min(3, { message: "Option2 must be at least 3 characters." })
    .max(100),
  option3: z
    .string()
    .min(3, { message: "Option3 must be at least 3 characters." })
    .max(100),
});

const inputClasses =
  "h-12 w-full rounded-2xl border-slate-200 bg-slate-50/60 px-4 text-[15px] placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-emerald-500/15";

const labelClasses =
  "text-xs font-bold uppercase tracking-[0.14em] text-slate-500";

const AddPoll = () => {
  const [open, setOpen] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      option1: "",
      option2: "",
      option3: "",
    },
  });

  const PollMutation = useAddPoll();

  function onSubmit(values: z.infer<typeof formSchema>) {
    PollMutation.mutate(values, {
      onSuccess: () => {
        form.reset();
        setOpen(false);
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-11 rounded-full bg-[#C8FF3D] px-5 text-sm font-bold text-[#07100A] shadow-[0_18px_40px_-24px_rgba(200,255,61,0.9)] hover:bg-[#0A110D] hover:text-white">
          <CirclePlus className="size-4" />
          Add poll
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] overflow-y-auto rounded-[2rem] border-slate-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(5,46,22,0.45)] sm:max-w-lg">
        <DialogHeader className="text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            <Sparkles className="size-3" />
            New poll
          </span>
          <DialogTitle className="mt-1 pr-8 font-Smooch text-2xl font-extrabold tracking-tight">
            Start a poll
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-slate-500">
            Ask the stands a question and give them three options to choose
            from.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClasses}>Question</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="e.g. Who takes the derby tonight?"
                      className="min-h-[96px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-500/15"
                    />
                  </FormControl>
                  <FormMessage className="text-xs font-semibold text-red-600" />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                <ListChecks className="size-3.5 text-emerald-600" />
                Answer options
              </p>

              <FormField
                control={form.control}
                name="option1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>Option 1</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g. Home win"
                        className={inputClasses}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-semibold text-red-600" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="option2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>Option 2</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g. Draw"
                        className={inputClasses}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-semibold text-red-600" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="option3"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClasses}>Option 3</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="e.g. Away win"
                        className={inputClasses}
                      />
                    </FormControl>
                    <FormMessage className="text-xs font-semibold text-red-600" />
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              disabled={PollMutation.isPending}
              className="h-12 w-full rounded-2xl bg-[#0A110D] text-sm font-bold text-white hover:bg-emerald-600"
            >
              {PollMutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Launch poll
                  <CirclePlus className="size-4" />
                </>
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPoll;
