import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  return (
    <>
      <div className="w-[90%] mx-auto rounded-b-3xl bg-white shadow-md shadow-slate-400 md:flex justify-between p-3 hidden ">
        <div className="flex items-center gap-2">
          <span className="font-bold font-Smooch text-3xl">Football</span>
          <span className="font-semibold font-Smooch text-3xl text-green-500">
            hub
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button className="p-4 bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600">
            Login
          </Button>
          <Button className="p-4 text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100">
            Sign up
          </Button>
        </div>
      </div>

      <div className="block md:hidden">
        <Sheet>
          <SheetTrigger>
            <Menu />
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle className="mb-5">
                <div className="flex items-center gap-2">
                  <span className="font-bold font-Smooch text-3xl">
                    Football
                  </span>
                  <span className="font-semibold font-Smooch text-3xl text-green-500">
                    hub
                  </span>
                </div>
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col  items-center gap-3">
              <Button className="p-4 bg-green-500 text-white font-bold font-Smooch text-xl hover:bg-green-600">
                Login
              </Button>
              <Button className="p-4 text-green-500 bg-white font-bold font-Smooch text-xl hover:bg-slate-100">
                Sign up
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Navbar;
