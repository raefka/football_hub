import { createFileRoute } from "@tanstack/react-router";
import { UserStore } from "../../stores/UserStore";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Welcome } from "types/match.type";
import Navbar from "../components/shared/Navbar";
import Sidebar from "../components/shared/Sidebar";

export const Route = createFileRoute('/about')({
  component: About,
});

function About() {
  const { currentUser } = UserStore();

  const { data: matches = [], isLoading, error } = useQuery({
    queryKey: ['matches'],
    queryFn: async () => {
      const response = await axios.get("http://localhost:4000/matches", {
        params: {
          date: '2025-07-30'
        }
      });
      return response.data;
    }
  });

  if (isLoading) {
    return <p className="text-center">Loading matches...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center">Failed to load matches</p>;
  }

  return (
    <div className="bg-slate-50 flex flex-col gap-5">
      <Navbar/>
      <div className="flex gap-5 w-full"> 
        <Sidebar />
        <div className="flex-1">
          {/* Main content goes here */}
        </div>
      </div>
    </div>
  );
}


{/* <p>hello {currentUser.email}</p>
      <div className="flex flex-col items-center">
        {matches.map((match: Welcome, index: number) => (
          <div key={index} className="p-4 m-2 border rounded shadow w-full max-w-md">
            <img src={match.league.logo} alt="logo" className="size-8 object-cover" />
            <h2 className="text-lg font-bold">{match.league.name}</h2>
            <p>{match.teams.home.name} vs {match.teams.away.name}</p>
            <span className="text-sm text-gray-600">{new Date(match.fixture.date).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true, 
            })}</span>
          </div>
        ))}
      </div> */}