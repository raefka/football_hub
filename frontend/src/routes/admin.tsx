import { createFileRoute } from "@tanstack/react-router";
import { UserStore } from "../../stores/UserStore";
import Navbar from "@/components/shared/Navbar";
import { Users } from "lucide-react";
import AdminTabs from "@/components/shared/AdminTabs";

export const Route = createFileRoute("/admin")({
  component: RouteComponent,
});

function RouteComponent() {
  const { currentUser } = UserStore();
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
                <span className="font-bold text-2xl text-center">100</span>
              </div>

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
                <span className="font-bold text-2xl text-center">100</span>
              </div>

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
                <span className="font-bold text-2xl text-center">100</span>
              </div>
            </div>

            <AdminTabs/>
          </div>
        </div>
      </div>
    </div>
  );
}
