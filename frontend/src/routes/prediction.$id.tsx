import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/shared/Sidebar";
import  StatsTabs from "@/components/shared/StatsTabs";
import { Progress } from "@/components/ui/progress";
import { createFileRoute } from "@tanstack/react-router";
import { ChartBarDecreasing, TrendingUp, Trophy } from "lucide-react";

export const Route = createFileRoute("/prediction/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-slate-50 flex flex-col gap-5">
          <Navbar />
          <div className="flex gap-5 w-full">
            <Sidebar />
            <div className="flex-1 w-auto flex flex-col  gap-3 ">
                <div className="flex justify-center  gap-3">
                     <img src="/loginimage.jpg" alt="image" className="size-8 object-cover" />
                    <h1 className="font-bold font-Smooch text-2xl ">Football match -2025</h1>
                </div>
                <span className="text-xl font- text-slate-400 font-Smooch text-center">Match predictions & analysis</span>


                <div className="w-auto min-h-[120px] flex flex-col md:flex-row gap-3 md:gap-0 justify-between p-6 bg-white rounded-xl mr-4 items-center shadow-sm shadow-slate-400 my-2">
                    <div className="flex gap-2 items-center">
                        <img src="/loginimage.jpg" alt="image" className="size-8 object-cover" />
                        <div className="flex flex-col gap-1">
                            <span className="font-bold">Team A</span>
                            <span className="text-md text-slate-400">Home</span>
                        </div>
                    </div>
                    <span className="font-bold font-Smooch text-5xl">vs</span>
                    <div className="flex gap-2 items-center">
                        <div className="flex flex-col gap-1">
                            <span className="font-bold">Team A</span>
                            <span className="text-sm text-slate-400">Away</span>
                        </div>
                        <img src="/loginimage.jpg" alt="image" className="size-8 object-cover" />
                    </div>
                </div>

                <div className="w-auto min-h-[180px] flex flex-col  gap-3 p-6 bg-slate-100 rounded-xl mr-4 shadow-sm shadow-slate-400 my-2">
                    <div className="flex gap-2">
                        <Trophy className="stroke-green-500" />
                        <span className="text-green-500 text-md font-Smooch ">Prediction</span> 
                    </div>
                    <div className="flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-center">
                        <div className="flex flex-col items-center">
                          <h2 className="text-green-500 font-Smooch text-4xl font-bold text-center">Deportivo Garcilaso</h2>
                           <span className="text-md text-green-500 font-Smooch font-semibold text-center ">Win or draw</span>
                        </div>

                        <div className="flex flex-col items-center">
                          <span className="text-slate-500 font-Smooch font-bold text-center ">Advice</span>
                           <span className=" text-slate-400 font-Smooch font-bold text-center">Double chance : Deportivo Garcilaso or draw</span>
                        </div>

                        <div className="flex flex-col items-center">
                          <span className="text-slate-500 font-Smooch font-bold text-center">Goals Prediction</span>
                           <div className="flex gap-2 text-center">
                               <span className=" text-slate-400 font-Smooch font-bold">Home: 1.5</span>
                               <span className=" text-slate-400 font-Smooch font-bold">Away: 0.6</span>
                           </div>
                        </div>
                    </div>
                </div>

                <div className="w-auto h-auto flex flex-col gap-4  p-6 bg-white rounded-xl mr-4  shadow-sm shadow-slate-400 my-2">
                   <div className="flex gap-2 items-center">
                        <ChartBarDecreasing />
                        <span className="text-xl font-Smooch font-bold">Win Probalbilties</span> 
                    </div>

                    <div className="flex flex-col gap-1">
                       <div className="flex justify-between">
                           <span className="font-Smooch font-semibold">Real madrid Win</span>
                           <span className="font-Smooch font-semibold text-cyan-500 ">65%</span>
                       </div>
                       <Progress value={65} />
                    </div>

                    <div className="flex flex-col gap-1">
                       <div className="flex justify-between">
                           <span className="font-Smooch font-semibold  ">Barcelona Win</span>
                           <span className="font-Smooch font-semibold text-red-500 ">25%</span>
                       </div>
                       <Progress value={25} />
                    </div>

                    <div className="flex flex-col gap-1">
                       <div className="flex justify-between">
                           <span className="font-Smooch font-semibold  ">Draw</span>
                           <span className="font-Smooch font-semibold text-yellow-500 ">10%</span>
                       </div>
                       <Progress value={10} />
                    </div>
                </div>

                <div className="w-auto h-auto flex flex-col gap-4  p-6 bg-white rounded-xl mr-4  shadow-sm shadow-slate-400 my-2">
                   <div className="flex gap-2 items-center">
                        <TrendingUp />
                        <span className="text-xl font-Smooch font-bold">Team Comparison</span> 
                    </div>

                    <div className="grid grid-cols-2 md:flex  md:flex-row justify-around ">
                        <div className="flex flex-col items-center gap-2">
                           <span className="text-slate-400 font-Smooch font-bold">Form</span>
                           <span className="text-2xl text-cyan-700 font-bold">53%</span>
                           <span className="text-slate-400 font-Smooch font-bold">vs 27%</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                           <span className="text-slate-400 font-Smooch font-bold">Attack</span>
                           <span className="text-2xl text-green-500 font-bold">75%</span>
                           <span className="text-slate-400 font-Smooch font-bold">vs 25%</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                           <span className="text-slate-400 font-Smooch font-bold">Defence</span>
                           <span className="text-2xl text-red-500 font-bold">73%</span>
                           <span className="text-slate-400 font-Smooch font-bold">vs 27%</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                           <span className="text-slate-400 font-Smooch font-bold">Overall</span>
                           <span className="text-2xl text-purple-700 font-bold">60%</span>
                           <span className="text-slate-400 font-Smooch font-bold">vs 40%</span>
                        </div>
                    </div>
                </div>

                <StatsTabs />

            </div>
          </div>
        </div>
  )
}