import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { Camera, ShieldCheck, ShieldX, Trash2, UserPen } from "lucide-react";
import { isAuthenticated } from "@/lib/utils";
import { useEffect, useState } from "react";
import { UserStore } from "../../stores/UserStore";
import UploadWidget from "@/components/uploadWidget";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import PostsTable from "@/components/shared/PostsTable";

const formSchema = z.object({
  first_Name: z.string().min(2).max(20),
  last_Name: z.string().min(2).max(20),
  email: z.string().email(),
  password: z.string().min(8).max(20),
  image: z.string().optional(),
});

export const Route = createFileRoute("/editProfile")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const { currentUser } = UserStore((state) => state);
  const removeCurrentUser = (UserStore as any).getState?.().removeCurrentUser ?? (() => {});
  const [image, setImage] = useState(currentUser.image || "");
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_Name: currentUser.firstName,
      last_Name: currentUser.lastName,
      email: currentUser.email,
      password: "",
      image: currentUser.image,
    },
  });

  const DeleteMutation = useMutation({
    mutationFn: async() =>{
      const response = await axios.delete(`http://localhost:4000/users/api/deleteuser/${currentUser.id}`, { withCredentials: true });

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

  const formMutation = useMutation({
    mutationFn: async (updateData: z.infer<typeof formSchema>) => {
      const res = await axios.put(
        `http://localhost:4000/users/api/user/${currentUser.id}`,
        updateData,
        { withCredentials: true }
      );
      return res.data;
    },

    onSuccess: () => {
      toast.success("profile edited successfully");
    },
    onError: () => {
      toast.error("error editing profile");
    },
  });

  useEffect(() => {
    if (image) {
      form.setValue("image", image);
    }
  }, [image]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    formMutation.mutate(values);
  }

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex gap-5 w-full">
        <Sidebar />
        <div className="flex-1 w-auto flex flex-col gap-3">
          <h1 className="font-bold font-Smooch text-3xl">Edit Profile</h1>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="flex flex-col lg:flex-row gap-5">
                <div className="flex flex-col gap-5 w-full lg:w-1/4 items-center justify-center bg-white p-4 rounded-xl shadow-sm shadow-slate-400">
                  <FormField
                    control={form.control}
                    name="image"
                    render={() => (
                      <FormItem>
                        <FormLabel>
                          <div className="flex items-center gap-2">
                            <Camera className="stroke-green-500" />
                            <span className="font-Smooch font-normal text-xl ">
                              Profile Image
                            </span>
                          </div>
                        </FormLabel>
                        <FormControl>
                          <img
                            src={image || "/loginimage.jpg"}
                            alt="profile"
                            className="size-60 rounded-full"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <UploadWidget
                    uwConfig={{
                      multiple: false,
                      cloudName: "dxurkrqmb",
                      uploadPreset: "anihub",
                    }}
                    setImage={setImage}
                    type="one"
                  />
                  <Button className="text-xl font-bold font-Smooch bg-red-500 text-white hover:text-white hover:bg-red-600 w-fit flex items-center justify-center" onClick={() => DeleteMutation.mutate()}>
                    <Trash2 className="size-9" />
                    <span>Delete account</span>
                  </Button>
                </div>
                <div className="flex flex-col gap-4 w-full bg-white shadow-sm shadow-slate-400 p-4 rounded-2xl mr-2">
                  <div className="flex  justify-between">
                    <div className="flex items-center gap-2">
                      <UserPen className="stroke-green-500" />
                      <span className="font-Smooch font-normal text-xl ">
                        Profile information
                      </span>
                    </div>
                    {currentUser.isVerified ? (
                      <div className="bg-green-500 rounded-xl p-2 flex items-center gap-2">
                         <ShieldCheck  className="stroke-white" />
                         <span className="text-white font-semibold">Account Verified</span>
                      </div>
                    ):(
                      <div className="bg-red-500 rounded-xl p-2 flex items-center gap-2">
                         <ShieldX  className="stroke-white" />
                         <span className="text-white font-semibold">Account not Verified</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-8 w-full">
                    <FormField
                      control={form.control}
                      name="first_Name"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3 ">
                          <FormLabel>first Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="first Name"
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
                      name="last_Name"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>last Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="last Name"
                              {...field}
                              className="w-full"
                            />
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex flex-wrap gap-8 w-full">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Email"
                              {...field}
                              className="w-full"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {currentUser.provider == 'self' && (<FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Password"
                              {...field}
                              className="w-full"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />)}
                  </div>

                  {!currentUser.isVerified && (<Button className="bg-green-600 text-white font-semibold p-2 rounded-2xl w-fit">Verify Email</Button>)}

                  <Button
                    type="submit"
                    className="w-fit bg-green-500 text-xl font-semibold text-white hover:bg-green-600"
                    disabled={formMutation.isPending}
                  >
                    {formMutation.isPending ? "saving..." : "Save changes"}
                  </Button>
                </div>
              </div>
            </form>
          </Form>

          <PostsTable id={currentUser.id} />
        </div>
      </div>
    </div>
  );
}
