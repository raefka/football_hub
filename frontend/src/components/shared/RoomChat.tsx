import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useSendMessage } from "@/hooks/RoomHook";
import type { RoomMessage } from "types/room.type";
import { UserStore } from "../../../stores/UserStore";
import { Loader2, MessageCircle, Send } from "lucide-react";

type RoomChatProps = {
  fixtureId: number;
  messages: RoomMessage[];
};

const reactions = ["🔥", "⚽", "😱", "😂", "👏", "💚"];

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function RoomChat({ fixtureId, messages }: RoomChatProps) {
  const [content, setContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const mutation = useSendMessage(fixtureId);
  const { currentUser } = UserStore((state) => state);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages.length]);

  const send = (text: string, type: "message" | "reaction" = "message") => {
    const trimmed = text.trim();
    if (!trimmed || mutation.isPending) return;

    mutation.mutate(
      { content: trimmed, type },
      {
        onSuccess: () => {
          if (type === "message") setContent("");
        },
      }
    );
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    send(content);
  };

  return (
    <section className="flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
            <MessageCircle className="size-4" />
          </span>
          <div>
            <p className="font-Smooch text-lg font-bold leading-none">
              Live match chat
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              {messages.length} {messages.length === 1 ? "message" : "messages"}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Live
        </span>
      </div>

      <div
        ref={scrollRef}
        className="flex h-[420px] flex-col gap-3 overflow-y-auto bg-[#F8FAF5] px-4 py-4 sm:px-5"
      >
        {messages.length === 0 ? (
          <div className="m-auto flex max-w-xs flex-col items-center text-center">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
              <MessageCircle className="size-5" />
            </span>
            <p className="mt-3 font-Smooch text-xl font-bold">
              Kick off the conversation
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Share your take on the match — the stands are listening.
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const own = message.author.id === currentUser.id;
            const isReaction = message.type === "reaction";
            return (
              <div
                key={message.id}
                className={own ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    own
                      ? "flex max-w-[85%] items-end gap-2"
                      : "flex max-w-[85%] flex-row-reverse items-end gap-2"
                  }
                >
                  <img
                    src={message.author.image || "/loginimage.jpg"}
                    alt={`${message.author.first_Name} ${message.author.last_Name}`}
                    className="size-8 shrink-0 rounded-full object-cover ring-2 ring-white"
                  />
                  <div
                    className={
                      own
                        ? "rounded-2xl rounded-br-md bg-[#0A110D] px-3.5 py-2.5 text-white"
                        : "rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-2.5 text-slate-800"
                    }
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          own
                            ? "text-[11px] font-bold text-[#C8FF3D]"
                            : "text-[11px] font-bold text-emerald-700"
                        }
                      >
                        {own
                          ? "You"
                          : `${message.author.first_Name} ${message.author.last_Name}`}
                      </span>
                      <span
                        className={
                          own
                            ? "text-[10px] font-semibold text-white/40"
                            : "text-[10px] font-semibold text-slate-400"
                        }
                      >
                        {formatTime(message.created_At)}
                      </span>
                    </div>
                    <p
                      className={
                        isReaction
                          ? "mt-1 text-3xl leading-none"
                          : "mt-1 break-words text-sm leading-relaxed"
                      }
                    >
                      {message.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="border-t border-slate-100 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-1.5 pb-3">
          <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            React
          </span>
          {reactions.map((emoji) => (
            <button
              key={emoji}
              type="button"
              disabled={mutation.isPending}
              onClick={() => send(emoji, "reaction")}
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-lg transition-transform hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-white disabled:opacity-50"
              aria-label={`React with ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={280}
            placeholder="Share your matchday take..."
            className="h-11 min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-emerald-500/15"
          />
          <button
            type="submit"
            disabled={mutation.isPending || !content.trim()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0A110D] text-[#C8FF3D] transition-colors hover:bg-emerald-600 hover:text-white disabled:opacity-50"
            aria-label="Send message"
          >
            {mutation.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Send className="size-4" />
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
