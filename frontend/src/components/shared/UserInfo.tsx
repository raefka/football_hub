import { UserStore } from "../../../stores/UserStore";

const UserInfo = () => {
const { currentUser } = UserStore((state) => state);  
return (
    <div className="shadow-sm shadow-slate-400 bg-white  rounded-3xl w-[250px] h-fit p-6 lg:flex flex-col gap-3 hidden">
      <div className="flex items-center justify-center gap-3 ">
        <img
          src={currentUser?.image || "/loginimage.jpg"}
          alt="image"
          className="size-10 rounded-full "
        />
        <div className="flex flex-col">
          <span className="font-bold font-Smooch text-xl">{currentUser?.firstName} {currentUser?.lastName || "Football fan"}</span>
          <span className="text-md text-slate-400 font-Smooch font-semibold">
            Football Enthusiast
          </span>
        </div>
      </div>
      <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
        Sports
      </span>
      <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
        Football
      </span>
      <span className="text-white font-bold bg-green-500 p-3 rounded-3xl w-fit">
        Football posts
      </span>
    </div>
  );
};

export default UserInfo;
