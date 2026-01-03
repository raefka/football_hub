import { createFileRoute } from "@tanstack/react-router";
import { UserStore } from "../../stores/UserStore";
import Navbar from "@/components/shared/Navbar";
import { Users } from "lucide-react";
import AdminTabs from "@/components/shared/AdminTabs";
import { useUsersInfo } from "@/hooks/UserHook";
import { Component } from "@/components/luma-spin";
import { isAuthenticated } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function RouteComponent() {
  const { currentUser } = UserStore();
  const {data,isLoading,isError} = useUsersInfo();

  if(isLoading) return <div className="w-full h-screen flex items-center justify-center">
    <Component />
    </div>;
  if(isError) return <div>Error loading data</div>;

  const users = data?.users;
  const admins = data?.admins;
  const newUsers = data?.usersLastMonth;
  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex flex-col gap-5 p-10">
        <div className="flex flex-col gap-5">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex gap-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2 size-32 bg-white shadow-sm shadow-slate-500 rounded-2xl p-4">
                <div className="flex gap-2">
                  <Users className="stroke-green-500 size-9" />
                  <div className="flex flex-col gap-0">
                    <span className="font-semibold text-lg">Total</span>
                    <span className="font-semibold text-lg text-green-500">
                      Users
                    </span>
                  </div>
                </div>
                <span className="font-bold text-2xl text-center">{users}</span>
              </div>

              <div className="flex flex-col gap-2 size-32 bg-white shadow-sm shadow-slate-500 rounded-2xl p-4">
                <div className="flex gap-2">
                  <Users className="stroke-green-500 size-9" />
                  <div className="flex flex-col gap-0">
                    <span className="font-semibold text-lg">Total</span>
                    <span className="font-semibold text-lg text-green-500">
                      Admins
                    </span>
                  </div>
                </div>
                <span className="font-bold text-2xl text-center">{admins}</span>
              </div>

              <div className="flex flex-col gap-2 size-32 bg-white shadow-sm shadow-slate-500 rounded-2xl p-4">
                <div className="flex gap-2">
                  <Users className="stroke-green-500 size-9" />
                  <div className="flex flex-col gap-0">
                    <span className="font-semibold text-lg">New</span>
                    <span className="font-semibold text-lg text-green-500">
                      Users 
                    </span>
                  </div>
                </div>
                <span className="font-bold text-2xl text-center">{newUsers}</span>
              </div>
            </div>

            <AdminTabs/>
          </div>
        </div>
      </div>
    </div>
  );
}
