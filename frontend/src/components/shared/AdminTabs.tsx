import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText, Users } from "lucide-react";
import PostInfo from "./PostInfo";
import { formatDate } from "@/lib/utils";
import DialogUserInfo from "./DialogUserInfo";
import { useUser } from "@/hooks/UserHook";
import DeleteUserDialog from "./DeleteUserDialog";
import { usePosts } from "@/hooks/PostHook";
import { TableSkeleton } from "./TableSkeleton";

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  refused: "bg-red-50 text-red-600 border-red-200",
};

const statusDots: Record<string, string> = {
  pending: "bg-amber-500",
  accepted: "bg-emerald-500",
  refused: "bg-red-500",
};

const AdminTabs = () => {
  const [page, setPage] = useState(1);

  const { isLoading: usersLoading, error: usersError, data: usersData } = useUser();
  const { postsData, postsLoading, postsError } = usePosts(page);

  const users = usersData || [];
  const posts = postsData?.posts || [];
  const totalPages = postsData?.totalPages || 1;

  if (usersError || postsError) {
    return (
      <div className="rounded-[1.75rem] border border-red-100 bg-white p-8 text-center text-sm font-semibold text-red-500">
        Error loading data
      </div>
    );
  }

  return (
    <div className="w-full rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)] sm:p-6">
      <Tabs defaultValue="users" className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList className="inline-flex h-auto items-center justify-start gap-1 rounded-full border border-slate-200 bg-slate-50/80 p-1.5">
            <TabsTrigger
              value="users"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 data-[state=active]:bg-[#0A110D] data-[state=active]:text-white data-[state=active]:shadow-none"
            >
              <Users className="size-3.5" />
              Users
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold">
                {users.length}
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="posts"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 data-[state=active]:bg-[#0A110D] data-[state=active]:text-white data-[state=active]:shadow-none"
            >
              <FileText className="size-3.5" />
              Posts
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold">
                {posts.length}
              </span>
            </TabsTrigger>
          </TabsList>
          <span className="hidden text-xs font-semibold text-slate-400 sm:block">
            {usersLoading || postsLoading
              ? "Refreshing..."
              : "Synced with the hub"}
          </span>
        </div>

        <TabsContent value="users" className="mt-5">
          {usersLoading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-100">
              <Table className="bg-white">
                <TableHeader>
                  <TableRow className="border-slate-100 hover:bg-transparent">
                    <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      First Name
                    </TableHead>
                    <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Last Name
                    </TableHead>
                    <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Email
                    </TableHead>
                    <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Role
                    </TableHead>
                    <TableHead className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {users.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-10 text-center text-sm font-semibold text-slate-400"
                      >
                        No users found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    users.map((user) => (
                      <TableRow
                        key={user.id}
                        className="border-slate-100 transition-colors hover:bg-slate-50/70"
                      >
                        <TableCell className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={user.image || "/loginimage.jpg"}
                              alt={user.first_Name}
                              className="size-9 rounded-full object-cover ring-2 ring-[#EAF8D8]"
                            />
                            <span className="font-bold text-slate-800">
                              {user.first_Name}
                            </span>
                          </div>
                        </TableCell>

                        <TableCell className="px-4 py-3 font-semibold text-slate-700">
                          {user.last_Name}
                        </TableCell>
                        <TableCell className="px-4 py-3 text-sm font-medium text-slate-500">
                          {user.email}
                        </TableCell>
                        <TableCell className="px-4 py-3">
                          <span
                            className={
                              user.role === "admin"
                                ? "inline-flex items-center gap-1.5 rounded-full bg-[#0A110D] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#C8FF3D]"
                                : "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500"
                            }
                          >
                            {user.role}
                          </span>
                        </TableCell>

                        <TableCell className="px-4 py-3">
                          <div className="flex gap-2">
                            <DialogUserInfo {...user} />
                            <DeleteUserDialog userId={user.id} />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        <TabsContent value="posts" className="mt-5">
          {postsLoading ? (
            <TableSkeleton />
          ) : (
            <>
              <div className="overflow-x-auto rounded-2xl border border-slate-100">
                <Table className="bg-white">
                  <TableHeader>
                    <TableRow className="border-slate-100 hover:bg-transparent">
                      <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Creator Name
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Status
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Created At
                      </TableHead>
                      <TableHead className="px-4 py-3 text-right text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {posts.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          className="py-10 text-center text-sm font-semibold text-slate-400"
                        >
                          No posts found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      posts.map((post) => (
                        <TableRow
                          key={post.id}
                          className="border-slate-100 transition-colors hover:bg-slate-50/70"
                        >
                          <TableCell className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={post.author.image || "/loginimage.jpg"}
                                alt={post.author.first_Name}
                                className="size-9 rounded-full object-cover ring-2 ring-[#EAF8D8]"
                              />
                              <span className="font-bold text-slate-800">
                                {post.author.first_Name} {post.author.last_Name}
                              </span>
                            </div>
                          </TableCell>

                          <TableCell className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] ${
                                statusStyles[post.status] ||
                                "border-slate-200 bg-slate-50 text-slate-500"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  statusDots[post.status] || "bg-slate-400"
                                }`}
                              />
                              {post.status}
                            </span>
                          </TableCell>
                          <TableCell className="px-4 py-3 text-sm font-semibold text-slate-500">
                            {formatDate(post.created_At)}
                          </TableCell>

                          <TableCell className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <PostInfo {...post} />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" />
                  Previous
                </button>

                <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-600">
                  Page {page} / {totalPages}
                </span>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0A110D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTabs;
