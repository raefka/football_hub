import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserStore } from "../../../stores/UserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useState } from "react";

const formSchema = z.object({
  option: z.string(),
});

const AddVote = ({options,pollId}: {options: string[],pollId:number}) => {
  const {currentUser} = UserStore((state) => state);
  const [option,setOption] = useState("");

  const VoteMutation= useMutation({
    mutationFn: async ({option, voterId, pollId}: {option: z.infer<typeof formSchema>, voterId:number, pollId:number}) => {
      const response = await axios.post(`http://localhost:4000/polls/vote/${pollId}`,{option,voterId},{withCredentials:true});
      return response.data;
    },
    onSuccess: () =>{
      toast.success('Vote added successfully')
    },
    onError: ()=>{
      toast.error('Error adding vote');
    }
  })
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      option: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    VoteMutation.mutate({ option: values, voterId: currentUser.id, pollId });
  }
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="bg-green-500 hover:bg-green-600 text-white hover:text-white p-2 rounded-2xl font-semibold text-lg"
          >
            Vote
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Vote</DialogTitle>
            <DialogDescription>
              Choose the vote that you would like to cast.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="option"
                render={() => (
                  <FormItem>
                    <FormLabel>Choose the option</FormLabel>
                    <FormControl>
                      <Select defaultValue={option} onValueChange={(value)=> setOption(value)}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Option" />
                        </SelectTrigger>
                        <SelectContent>
                            {options.map((opt, index) => (
                                <SelectItem key={index} value={opt}>{opt}</SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="bg-green-500 rounded-2xl text-white hover:bg-green-600 hover:text-white " disabled={VoteMutation.isPending}>{VoteMutation.isPending ? 'voting...' : 'Vote'}</Button>
            </form>
          </Form>
        </DialogContent>
      </form>
    </Dialog>
  );
};

export default AddVote;
