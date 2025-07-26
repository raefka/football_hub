import { Button } from "../ui/button"

const Navbar = () => {
  return (
    <div className="w-[90%] mx-auto rounded-b-3xl bg-white shadow-md shadow-slate-400 flex justify-between p-3">
        <div className="flex items-center gap-2">
            <span className="font-bold font-Smooch text-3xl">Football</span>
            <span className="font-semibold font-Smooch text-3xl text-green-500">hub</span>
        </div>

        <div className="flex items-center gap-3">
           <Button className="p-4 bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600">Login</Button>
           <Button className="p-4 text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100">Sign up</Button>
        </div>
    </div>
  )
}

export default Navbar