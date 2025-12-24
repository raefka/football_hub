import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import type { PostsResponse } from "types/post.type";
import { CircleX } from "lucide-react";
import PostInfo from "./PostInfo";
import { formatDate } from "@/lib/utils";
import DialogUserInfo from "./DialogUserInfo";
import { useUser } from "@/hooks/UserHook";
import DeleteUserDialog from "./DeleteUserDialog";

const AdminTabs = () => {
  const [page, setPage] = useState(1);
  

  const {isLoading: usersLoading, error: usersError, data: usersData } = useUser();

  const {
    data: postsData,
    isLoading: postsLoading,
    error: postsError,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: async ({ queryKey }) => {
      const currentPage = queryKey[1];
      const response = await axios.get(
        `http://localhost:4000/posts/allposts/${currentPage}`
      );
      return response.data as PostsResponse;
    },
  });

  const users = usersData || [];
  const posts = postsData?.posts || [];
  const totalPages = postsData?.totalPages || 1;

  if (usersLoading || postsLoading) return <div>Loading...</div>;
  if (usersError || postsError) return <div>Error loading data</div>;

  return (
    <div className="flex w-full max-w-6xl flex-col gap-6 ">
      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="posts">Posts</TabsTrigger>
        </TabsList>

        <TabsContent value="users">
          <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead>First Name</TableHead>
                <TableHead>Last Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
                {users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center font-bold">
                  No users found.
                  </TableCell>
                </TableRow>
                ) : (
                users.map((user) => (
                  <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                    <img src={user.image || "/loginimage.jpg"} className="rounded-full size-9" />
                    <span className="font-bold text-lg">{user.first_Name}</span>
                    </div>
                  </TableCell>

                  <TableCell className="font-bold text-lg">{user.last_Name}</TableCell>
                  <TableCell className="font-bold text-lg">{user.email}</TableCell>

                  <TableCell>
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
        </TabsContent>

        <TabsContent value="posts">
          <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead>Creator Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
                {posts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center font-bold">
                  No posts found.
                  </TableCell>
                </TableRow>
                ) : (
                posts.map((post) => (
                  <TableRow key={post.id}>
                  <TableCell>
                    <div className="flex gap-2 items-center">
                    <img src={post.author.image || "/loginimage.jpg"} className="rounded-full size-9" />
                    <span className="font-bold text-lg">{post.author.first_Name} {post.author.last_Name}</span>
                    </div>
                  </TableCell>

                  <TableCell className="font-semibold text-lg">
                    {post.status === 'pending' ? (
                    <span className="bg-orange-400 p-2 rounded-2xl text-white">{post.status} ...</span>
                    ) : post.status === 'accepted' ? (
                    <span className="bg-green-400 p-2 rounded-2xl">{post.status}</span>
                    ) : (
                    <span className="bg-red-400 p-2 rounded-2xl">{post.status}</span>
                    )}
                  </TableCell>
                  <TableCell className="font-bold text-lg">{formatDate(post.created_At)}</TableCell>

                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                    <PostInfo {...post} />
                    <CircleX className="bg-red-500 p-2 stroke-white rounded-2xl size-9" />
                    </div>
                  </TableCell>
                  </TableRow>
                ))
                )}
            </TableBody>
          </Table>

          <div className="flex justify-between mt-4">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Previous
            </button>

            <span className="font-bold">
              Page {page} / {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTabs;
