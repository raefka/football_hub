import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useOwnPosts } from "@/hooks/PostHook";
import { formatDate } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  ImageIcon,
  ImageOff,
} from "lucide-react";
import { useState } from "react";
import { TableSkeleton } from "./TableSkeleton";

type Post = {
  id: number;
  content: string;
  status: string;
  created_At: string;
  image: string | null;
  authorId: number;
};

const statusStyles: Record<string, string> = {
  pending: "border-amber-100 bg-amber-50 text-amber-700",
  accepted: "border-emerald-100 bg-emerald-50 text-emerald-700",
  rejected: "border-red-100 bg-red-50 text-red-600",
};

const statusDotStyles: Record<string, string> = {
  pending: "bg-amber-500",
  accepted: "bg-emerald-500",
  rejected: "bg-red-500",
};

const PostsTable = ({ id }: { id: number }) => {
  const [page, setPage] = useState(1);
  const { data: ownPosts, isLoading, error } = useOwnPosts(id, page);

  const posts = ownPosts?.ownedPosts || [];
  const totalPages = ownPosts?.totalPages || 1;

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-[0_24px_60px_-46px_rgba(5,46,22,0.35)]">
        <TableSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-red-200 bg-white/70 px-6 py-14 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-600">
          <FileText className="size-6" />
        </span>
        <h3 className="mt-4 font-Smooch text-2xl font-bold">
          Couldn't load your posts
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-500">
          Something went wrong while fetching your posts. Try refreshing the
          page.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-46px_rgba(5,46,22,0.35)]">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-100 hover:bg-transparent">
              <TableHead className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Content
              </TableHead>
              <TableHead className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Status
              </TableHead>
              <TableHead className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Posted
              </TableHead>
              <TableHead className="px-5 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Attachment
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {posts.length === 0 ? (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4} className="px-5 py-14 text-center">
                  <div className="flex flex-col items-center">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                      <FileText className="size-6" />
                    </span>
                    <h3 className="mt-4 font-Smooch text-2xl font-bold">
                      No posts yet
                    </h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-500">
                      Share your first take in the fan zone and it will show up
                      here.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              posts.map((post: Post) => {
                const status = post.status.toLowerCase();
                return (
                  <TableRow
                    key={post.id}
                    className="border-slate-100 hover:bg-slate-50/60"
                  >
                    <TableCell className="max-w-[320px] px-5 py-4">
                      <span className="line-clamp-1 font-semibold text-slate-700">
                        {post.content}
                      </span>
                    </TableCell>

                    <TableCell className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                          statusStyles[status] ??
                          "border-red-100 bg-red-50 text-red-600"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            statusDotStyles[status] ?? "bg-red-500"
                          }`}
                        />
                        {post.status}
                      </span>
                    </TableCell>

                    <TableCell className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-slate-500">
                        <Clock3 className="size-3.5 text-slate-400" />
                        {formatDate(post.created_At)}
                      </span>
                    </TableCell>

                    <TableCell className="px-5 py-4">
                      {post.image ? (
                        <span className="inline-flex items-center gap-2.5">
                          <img
                            src={post.image}
                            alt="Post attachment"
                            className="h-10 w-14 rounded-xl object-cover ring-1 ring-slate-200"
                          />
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                            <ImageIcon className="size-3.5 text-emerald-600" />
                            Photo
                          </span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                          <ImageOff className="size-3.5" />
                          No image
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="size-3.5" />
          Previous
        </button>

        <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
          Page {page} / {totalPages}
        </span>

        <button
          type="button"
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:pointer-events-none disabled:opacity-40"
        >
          Next
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
};

export default PostsTable;
