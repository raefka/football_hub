import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { UserStore } from "../../../stores/UserStore";


const formSchema = z.object({
  content: z
    .string()
    .min(2, {
      message: "Content must be at least 2 characters.",
    })
    .max(500),
    option1: z.string().min(8,{message: "Option1 must be at least 8 characters."}).max(100),
    option2: z.string().min(8,{message: "Option2 must be at least 8 characters."}).max(100),
    option3: z.string().min(8,{message: "Option3 must be at least 8 characters."}).max(100),
});

const AddPoll = () => {
  const {currentUser} = UserStore((state) => state);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
      option1:"",
      option2:"",
      option3:""
    },
  });

  const PollMutation = useMutation({
      mutationFn: async (Data: z.infer<typeof formSchema>) => {
        const options = [Data.option1, Data.option2, Data.option3];
        const authorId = currentUser.id;
        const res = await axios.post(
          "http://localhost:4000/polls/addPoll",
          {content: Data.content, options, authorId},
          { withCredentials: true }
        );
        return res.data;
      },
  
      onSuccess: () => {
        toast.success("Poll added successfully");
      },
      onError: () => {
        toast.error("error adding poll");
      },
    });

  function onSubmit(values: z.infer<typeof formSchema>) {
    PollMutation.mutate(values);
  }

  return (
    <Dialog>
      <DialogTrigger className="font-bold text-white text-lg bg-green-500 p-2 rounded-3xl">
        Add Poll
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add poll form</DialogTitle>
          <DialogDescription>
            This is a form that allows you to add a new poll.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="What's on your mind?"
                      className="border border-slate-300 rounded-md p-2 w-full"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="option1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Option1</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Option1"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="option2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Option2</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Option2"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="option3"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Option3</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Option3"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={PollMutation.isPending} className="font-bold text-xl text-white bg-green-500 p-3 rounded-3xl">{PollMutation.isPending ? "Submitting..." : "Submit"}</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddPoll;
