import { useState } from "react";
import type { FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCreateRoomPoll } from "@/hooks/RoomHook";
import { CirclePlus, ListChecks, Loader2, Minus, Sparkles } from "lucide-react";

type AddRoomPollProps = {
  fixtureId: number;
  disabled?: boolean;
};

const durations = [
  { label: "1 min", value: 60 },
  { label: "2 min", value: 120 },
  { label: "5 min", value: 300 },
  { label: "10 min", value: 600 },
];

export default function AddRoomPoll({ fixtureId, disabled }: AddRoomPollProps) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [durationSeconds, setDurationSeconds] = useState(120);
  const [error, setError] = useState<string | null>(null);
  const mutation = useCreateRoomPoll(fixtureId);

  const updateOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)));
  };

  const addOption = () => {
    setOptions((prev) => (prev.length < 6 ? [...prev, ""] : prev));
  };

  const removeOption = (index: number) => {
    setOptions((prev) => (prev.length > 2 ? prev.filter((_, i) => i !== index) : prev));
  };

  const reset = () => {
    setContent("");
    setOptions(["", ""]);
    setDurationSeconds(120);
    setError(null);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const question = content.trim();
    const cleaned = options.map((opt) => opt.trim()).filter(Boolean);

    if (question.length < 2 || question.length > 160) {
      setError("Question must be between 2 and 160 characters.");
      return;
    }
    if (cleaned.length < 2) {
      setError("Add at least 2 options.");
      return;
    }
    if (new Set(cleaned).size !== cleaned.length) {
      setError("Options must be unique.");
      return;
    }
    if (cleaned.some((opt) => opt.length > 60)) {
      setError("Each option must be 60 characters or fewer.");
      return;
    }

    setError(null);
    mutation.mutate(
      { content: question, options: cleaned, durationSeconds },
      {
        onSuccess: () => {
          reset();
          setOpen(false);
        },
      }
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          disabled={disabled}
          className="h-10 rounded-full bg-[#0A110D] px-4 text-xs font-bold text-white hover:bg-emerald-600"
        >
          <CirclePlus className="size-4" />
          New room poll
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] w-[calc(100%-2rem)] overflow-y-auto rounded-[2rem] border-slate-200 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(5,46,22,0.45)] sm:max-w-lg">
        <DialogHeader className="text-left">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
            <Sparkles className="size-3" />
            Live in this room
          </span>
          <DialogTitle className="mt-1 pr-8 font-Smooch text-2xl font-extrabold tracking-tight">
            Ask the room
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-slate-500">
            Launch a quick poll for the fans watching this match. It closes
            automatically after the timer.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Question
            </label>
            <Textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              maxLength={160}
              placeholder="e.g. Who scores next?"
              className="min-h-[90px] w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-emerald-500/15"
            />
          </div>

          <div className="space-y-3">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <ListChecks className="size-3.5 text-emerald-600" />
              Options ({options.length}/6)
            </p>
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-xs font-extrabold text-emerald-700">
                  {String.fromCharCode(65 + index)}
                </span>
                <Input
                  value={option}
                  onChange={(event) => updateOption(index, event.target.value)}
                  maxLength={60}
                  placeholder={`Option ${index + 1}`}
                  className="h-10 rounded-xl border-slate-200 bg-slate-50/60 px-3 text-sm focus-visible:border-emerald-500 focus-visible:bg-white focus-visible:ring-[3px] focus-visible:ring-emerald-500/15"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    aria-label="Remove option"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-slate-400 transition-colors hover:border-red-200 hover:text-red-500"
                  >
                    <Minus className="size-4" />
                  </button>
                )}
              </div>
            ))}
            {options.length < 6 && (
              <button
                type="button"
                onClick={addOption}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
              >
                <CirclePlus className="size-4" />
                Add option
              </button>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Duration
            </label>
            <div className="flex flex-wrap gap-2">
              {durations.map((duration) => (
                <button
                  key={duration.value}
                  type="button"
                  onClick={() => setDurationSeconds(duration.value)}
                  className={
                    durationSeconds === duration.value
                      ? "rounded-full bg-[#0A110D] px-4 py-2 text-xs font-bold text-[#C8FF3D]"
                      : "rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:border-emerald-200"
                  }
                >
                  {duration.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={mutation.isPending}
            className="h-12 w-full rounded-2xl bg-[#0A110D] text-sm font-bold text-white hover:bg-emerald-600"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Launching...
              </>
            ) : (
              <>
                Launch poll
                <CirclePlus className="size-4" />
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
