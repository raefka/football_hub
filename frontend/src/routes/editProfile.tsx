import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import { createFileRoute, redirect } from "@tanstack/react-router";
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
import { Camera, ImageUp, Trash2, UserPen } from "lucide-react";
import { isAuthenticated } from "@/lib/utils";

const formSchema = z.object({
  username: z.string().min(2).max(50),
});

export const Route = createFileRoute("/editProfile")({
  beforeLoad: async () => {
      const ok = await isAuthenticated();
      if (!ok ) {
        throw redirect({ to: "/login" });
      }
    },
  component: RouteComponent,
});

function RouteComponent() {
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values);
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
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          <div className="flex items-center gap-2">
                            <Camera className="stroke-green-500" />
                            <span className="font-Smooch font-normal text-xl ">Profile Image</span>
                          </div>
                        </FormLabel>
                        <FormControl>
                          <img
                            src="/loginimage.jpg"
                            alt="profile"
                            className="size-60 rounded-full"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button className="text-xl font-bold font-Smooch bg-green-500 text-white hover:text-white hover:bg-green-600 w-fit flex items-center justify-center">
                    <ImageUp className="size-9" />
                    <span>Choose photo</span>
                  </Button>
                  <Button className="text-xl font-bold font-Smooch bg-red-500 text-white hover:text-white hover:bg-red-600 w-fit flex items-center justify-center">
                    <Trash2 className="size-9"/>
                    <span>Delete account</span>
                  </Button>
                </div>
                <div className="flex flex-col gap-4 w-full bg-white shadow-sm shadow-slate-400 p-4 rounded-2xl mr-2">
                    <div className="flex items-center gap-2">
                      <UserPen className="stroke-green-500" />
                      <span className="font-Smooch font-normal text-xl ">Profile information</span>
                    </div>
                  <div className="flex flex-wrap gap-8 w-full">
                    <FormField
                      control={form.control}
                      name="first Name"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3 ">
                          <FormLabel>first Name</FormLabel>
                          <FormControl>
                            <Input placeholder="first Name" {...field} className="w-full" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="last Name"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="last Name" {...field} className="w-full" />
                          </FormControl>
                          
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>


                  <div className="flex flex-wrap gap-8 w-full">
                    <FormField
                      control={form.control}
                      name="Email"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Email" {...field} className="w-full" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="Username"
                      render={({ field }) => (
                        <FormItem className="w-full  lg:w-1/3">
                          <FormLabel>Username</FormLabel>
                          <FormControl>
                            <Input placeholder="Username" {...field} className="w-full" />
                          </FormControl>
                          
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex flex-wrap gap-8 w-full">
                    <FormField
                      control={form.control}
                      name="Password"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <Input placeholder="Password" {...field} className="w-full" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="Confirm Password"
                      render={({ field }) => (
                        <FormItem className="w-full lg:w-1/3">
                          <FormLabel>Confirm Password"</FormLabel>
                          <FormControl>
                            <Input placeholder="Confirm Password" {...field} className="w-full" />
                          </FormControl>
                          
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>


                  <Button type="submit" className="w-fit bg-green-500 text-xl font-semibold text-white hover:bg-green-600">Save changes</Button>
                </div>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
