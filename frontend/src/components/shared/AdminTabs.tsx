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
import type { user } from "types/user.type";
import { ReceiptText, Trash } from "lucide-react";

const AdminTabs = () => {

  const {data,isLoading,error} = useQuery({
    queryKey: ['users'],
    queryFn: async () =>{
      const response = await axios.get('http://localhost:4000/users/api/getusers');
      return response.data;
    }
  })


  const users :user[] = data || [];

  if(isLoading){
    return <div>Loading...</div>
  }

  if(error){
    return <div>Error loading data</div>
  }

  return (
    <div className="flex w-full max-w-6xl flex-col gap-6 ">
      <Tabs defaultValue="users">
        <TabsList>
          <TabsTrigger value="users">users</TabsTrigger>
          <TabsTrigger value="posts">posts</TabsTrigger>
        </TabsList>
        <TabsContent value="users">
          <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead>First Name</TableHead>
                <TableHead>Last Name</TableHead>
                <TableHead >Email</TableHead>
                <TableHead >Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                {users.map((user) =>(
                  <>
                    <TableCell className="flex gap-2 items-center">
                      <img src={user.image} alt="img" className="rounded-full size-9"  />
                      <span className="font-bold text-lg">{user.first_Name}</span>
                    </TableCell>
                    <TableCell className="font-bold text-lg">{user.last_Name}</TableCell>
                    <TableCell className="font-bold text-lg">{user.email}</TableCell>
                    <TableCell className="flex gap-2 items-center">
                      <ReceiptText className="bg-blue-500 p-2 stroke-white rounded-2xl size-9" />
                      <Trash  className="bg-red-500 p-2 stroke-white rounded-2xl size-9" />
                    </TableCell>
                  </>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
        <TabsContent value="posts">
          <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">INV001</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell>Credit Card</TableCell>
                <TableCell className="text-right">$250.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminTabs;
