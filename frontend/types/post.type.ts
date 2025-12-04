import type { user } from "./user.type";

export type PostsResponse = {
    posts: Post[];
    totalPages: number;
}

export type Post ={
    id:number;
    content:string;
    image?:string;
    created_At:string;
    status:string;
    author: user;
}