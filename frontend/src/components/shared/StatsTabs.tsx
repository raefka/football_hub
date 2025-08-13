import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const StatsTabs = () => {
  return (
    <Tabs defaultValue="Recent Form" className="w-auto my-2 mx-4">
  <TabsList className="w-auto">
    <TabsTrigger value="Recent Form">Recent Form</TabsTrigger>
    <TabsTrigger value="Season Stats">Season Stats</TabsTrigger>
    <TabsTrigger value="Goal Analysis">Goal Analysis</TabsTrigger>
  </TabsList>
  <TabsContent value="Recent Form">
    <div className="w-auto h-auto flex flex-col md:flex-row gap-5">
       <div className="w-full md:w-1/2 h-fit p-4 bg-white shadow-md shadow-slate-400 rounded-2xl flex flex-col gap-2">
         <span className="font-bold font-Smooch text-xl ">Real Madrid - Last 5 Games</span>
         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Form</span>
            <span className="font-Smooch font-semibold">53%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Attack</span>
            <span className="font-Smooch font-semibold">75%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Defense</span>
            <span className="font-Smooch font-semibold">25%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-green-500">Goals For</span>
            <span className="font-Smooch font-semibold text-green-500">6 (1.2/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-red-500">Goals Against</span>
            <span className="font-Smooch font-semibold text-red-500">8 (0.9/game)</span>
         </div>
       </div>

        <div className="w-full md:w-1/2 h-fit p-4 bg-white shadow-md shadow-slate-400 rounded-2xl flex flex-col gap-2">
         <span className="font-bold font-Smooch text-xl ">Real Madrid - Last 5 Games</span>
         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Form</span>
            <span className="font-Smooch font-semibold">53%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Attack</span>
            <span className="font-Smooch font-semibold">75%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Defense</span>
            <span className="font-Smooch font-semibold">25%</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-green-500">Goals For</span>
            <span className="font-Smooch font-semibold text-green-500">6 (1.2/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-red-500">Goals Against</span>
            <span className="font-Smooch font-semibold text-red-500">8 (0.9/game)</span>
         </div>
       </div>
    </div>
  </TabsContent>
  <TabsContent value="Season Stats">
    <div className="w-auto h-auto flex flex-col md:flex-row gap-5">
    <div className="w-full md:w-1/2 h-fit p-4 bg-white shadow-md shadow-slate-400 rounded-2xl flex flex-col gap-2">
         <span className="font-bold font-Smooch text-xl ">Real Madrid - Season Record</span>
         <div className="flex justify-around">
             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-green-500 ">10</span>
                <span>wins</span>
             </div>

             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-yellow-500 ">5</span>
                <span>draw</span>
             </div>

             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-red-500 ">10</span>
                <span>losses</span>
             </div>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-green-500">Goals For</span>
            <span className="font-Smooch font-semibold text-green-500">30 (1.2/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-red-500">Goals Against</span>
            <span className="font-Smooch font-semibold text-red-500">22 (0.9/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Clean Sheets</span>
            <span className="font-Smooch font-semibold">10</span>
         </div>
    </div>

    <div className="w-full md:w-1/2 h-fit p-4 bg-white shadow-md shadow-slate-400 rounded-2xl flex flex-col gap-2">
         <span className="font-bold font-Smooch text-xl ">Real Madrid - Season Record</span>
         <div className="flex justify-around">
             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-green-500 ">10</span>
                <span>wins</span>
             </div>

             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-yellow-500 ">5</span>
                <span>draw</span>
             </div>

             <div className="flex flex-col items-center gap-1">
                <span className="font-bold text-2xl text-red-500 ">10</span>
                <span>losses</span>
             </div>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-green-500">Goals For</span>
            <span className="font-Smooch font-semibold text-green-500">30 (1.2/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold text-red-500">Goals Against</span>
            <span className="font-Smooch font-semibold text-red-500">22 (0.9/game)</span>
         </div>

         <div className="flex justify-between">
            <span className="font-Smooch font-semibold">Clean Sheets</span>
            <span className="font-Smooch font-semibold">10</span>
         </div>
    </div>
    </div>
  </TabsContent>
  <TabsContent value="Goal Analysis">View your goal analysis here.</TabsContent>
</Tabs>
  )
}

export default StatsTabs