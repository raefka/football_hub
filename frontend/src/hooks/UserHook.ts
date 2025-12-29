import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { user } from "types/user.type";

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