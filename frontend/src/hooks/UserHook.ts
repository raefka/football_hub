import type { ProfileSchema } from "@/routes/editProfile";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import axios from "axios";
import toast from "react-hot-toast";
import { UserStore } from "../../stores/UserStore";
import type { user } from "types/user.type";
import type z from "zod";

export function useUser() {
     const {isLoading, error, data} = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await axios.get("http://localhost:4000/users/api/getusers");
      return response.data as user[];
    },
  });

  return { isLoading, error, data };
}

export function useUsersInfo(){
  const {data,isLoading,isError} = useQuery({
    queryKey: ["dashboardInfo"],
    queryFn: async () =>{
      const response = await axios.get('http://localhost:4000/users/api/usersInfo');
      return response.data;
    }
  });

  return {data,isLoading,isError};
}

export function useDeleteUser(userId:number){
  return useMutation({
        mutationFn: async() =>{
            const response = await axios.delete(`http://localhost:4000/api/deleteUserByAdmin/${userId}`);
            return response.data;
        },onSuccess:() =>{
            toast.success("User deleted successfully");
        },onError:() =>{
            toast.error("Error deleting user");
        }
    });
}

export function useEditUserMutation(id:number) {
  const updateCurrentUser = UserStore((state) => state.updateCurrentUser);

  return useMutation({
    mutationFn: async (updateData: z.infer<typeof ProfileSchema>) => {
      const res = await axios.put(
        `http://localhost:4000/users/api/user/${id}`,
        updateData,
        { withCredentials: true }
      );
      return res.data;
    },

    onSuccess: (data) => {
      toast.success("profile edited successfully");
      updateCurrentUser({
        firstName: data.first_Name,
        lastName: data.last_Name,
        image: data.image,
      });

    },
    onError: () => {
      toast.error("error editing profile");
    },
  });
}

export function useDeleteUserMutation(id:number) {
  const removeCurrentUser = (UserStore as any).getState?.().removeCurrentUser ?? (() => {});
  const router = useRouter();

  return useMutation({
      mutationFn: async() =>{
        const response = await axios.delete(`http://localhost:4000/users/api/deleteuser/${id}`, { withCredentials: true });
  
        return response.data;
      },
      onSuccess:() =>{
        toast.success('Account deleted successfully');
        removeCurrentUser();
        router.navigate({to:'/'});
      },onError: () =>{
        toast.error('Error deleting account');
      }
    })
}