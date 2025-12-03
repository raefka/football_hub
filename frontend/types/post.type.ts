import type { user } from "./user.type";

export type PostsResponse = {
    posts: Posts[];
    totalPages: number;
}

export type Posts ={
    id:number;
    content:string;
    image?:string;
    created_At:string;
    status:string;
    author: user;
}