import { createFileRoute, redirect } from "@tanstack/react-router";
import { UserStore } from "../../stores/UserStore";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Welcome } from "types/match.type";
import Navbar from "../components/shared/Navbar";
import Sidebar from "../components/shared/Sidebar";
import { Clock12, MapPin, MoveRight } from "lucide-react";
import { isAuthenticated } from "@/lib/utils";
import LiveMatches from "@/components/shared/LiveMatches";

export const Route = createFileRoute("/matches")({
  beforeLoad: ({}) => {
    const authenticated = isAuthenticated();
    if (!authenticated) {
      throw redirect({
        to: "/login",
      });
    }
  },
  component: Matches,
});

function Matches() {
  const { currentUser } = UserStore();
  const date = new Date().toISOString().split("T")[0]; 
  const {
    data: matches = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["matches"],
    queryFn: async () => {
      const response = await axios.get("http://localhost:4000/matches", {
        params: {
          date: date,
        },
      });
      return response.data;
    },
  });

  if (isLoading) {
    return <p className="text-center">Loading matches...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center">Failed to load matches</p>;
  }

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar />
      <div className="flex gap-5 w-full">
        <Sidebar />
        <div className="flex-1 w-auto flex flex-col gap-3">
          <h1 className="font-bold font-Smooch text-3xl">Latest matches</h1>
          {/* <div className="flex flex-col gap-5 ">
            {matches.map((match: Welcome, index: number) => (
              <div
                className="items-center bg-white p-6 rounded-2xl shadow-sm shadow-slate-100 flex gap-3 justify-between"
                key={index}
              >
                <img
                  src={match.league.logo}
                  alt="logo"
                  className="size-8 object-cover"
                />
                <h2 className="text-lg font-bold">{match.league.name}</h2>
                <div className="flex items-center gap-2 ">
                  <img
                    src={match.teams.home.logo}
                    alt="logo"
                    className="size-8 object-cover"
                  />
                  <span>{match.teams.home.name}</span>
                  <span className="text-gray-500">vs</span>
                  <img
                    src={match.teams.away.logo}
                    alt="logo"
                    className="size-8 object-cover"
                  />
                  <span>{match.teams.away.name}</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Clock12 className="size-4 stroke-gray-500" />
                  <span className="text-sm text-gray-500">
                    {new Date(match.fixture.date).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <MapPin className="size-4 stroke-gray-500" />
                  <span className="text-xl font-semibold text-gray-500">
                    {match.league.country}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xl font-Smooch font-normal text-gray-500">
                    View details
                  </span>
                  <MoveRight className="size-6 stroke-green-500" />
                </div>
              </div>
            ))}
          </div> */}
          <LiveMatches /> 
        </div>
      </div>
    </div>
  );
}
