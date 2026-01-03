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
import { useState } from "react";
import { TableSkeleton } from "./TableSkeleton";

type Post = {
    id: number;
    content: string;
    status: string;
    created_At: string;
    image: string | null;
    authorId: number;
}

const PostsTable = ({id}:{id:number}) => {
    const [page, setPage] = useState(1);
    const {
    data: ownPosts,
    isLoading,
    error,
  } = useOwnPosts(id, page);

  const posts = ownPosts?.ownedPosts || [];
  console.log(ownPosts);
  const totalPages = ownPosts?.totalPages || 1;
  if (isLoading) return <TableSkeleton />;
  if (error) return <div>Error loading data</div>;
  return (
    <div className="">

    
    <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead>Content</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>created_at</TableHead>
                <TableHead>Image</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
                {posts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center font-bold">
                  No ownPosts found.
                  </TableCell>
                </TableRow>
                ) : (
                posts.map((post :Post) => (
                  <TableRow key={post.id}>
                  <TableCell>
                    <span className="line-clamp-1 font-bold w-[80%]">{post.content}</span>
                  </TableCell>

                    <TableCell>
                  {post.status === 'pending' ? (
                    <span className="bg-orange-400 p-2 rounded-2xl text-white">{post.status} ...</span>
                    ) : post.status === 'accepted' ? (
                    <span className="bg-green-400 p-2 rounded-2xl text-white font-bold text-lg">{post.status}</span>
                    ) : (
                    <span className="bg-red-400 p-2 rounded-2xl text-white font-bold text-lg">{post.status}</span>
                    )}
                    </TableCell>
                  <TableCell className="font-bold text-lg">{formatDate(post.created_At)}</TableCell>
                  <TableCell>
                    {post.image ? (
                        <span className="font-bold">Post with image</span>
                    ):(
                        <span className="font-bold">Post without image</span>
                    )}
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
          </div>
  )
}

export default PostsTable