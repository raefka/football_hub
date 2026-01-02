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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { UserStore } from "../../../stores/UserStore";

const formSchema = z.object({
  option: z.string().min(1, "Please select an option"),
});

type AddVoteProps = {
  options: string[];
  pollId: number;
};

const AddVote = ({ options, pollId }: AddVoteProps) => {
  const { currentUser } = UserStore((state) => state);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      option: "",
    },
  });

  const voteMutation = useMutation({
    mutationFn: async ({
      option,
      voterId,
    }: {
      option: string;
      voterId: number;
    }) => {
      const response = await axios.post(
        `http://localhost:4000/polls/vote/${pollId}`,
        { option, voterId },
        { withCredentials: true }
      );
      return response.data;
    },

    onSuccess: () => {
      toast.success("Vote added successfully");
      form.reset(); 
    },

    onError: () => {
      toast.error("Error adding vote");
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    voteMutation.mutate({
      option: values.option,
      voterId: currentUser.id,
    });
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-green-500 hover:bg-green-600 text-white rounded-2xl font-semibold">
          Vote
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Vote</DialogTitle>
          <DialogDescription>
            Choose the option that you would like to vote for.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="option"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Choose an option</FormLabel>
                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        {options.map((opt, index) => (
                          <SelectItem key={index} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={voteMutation.isPending}
              className="bg-green-500 hover:bg-green-600 text-white rounded-2xl"
            >
              {voteMutation.isPending ? "Voting..." : "Vote"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddVote;
