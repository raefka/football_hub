
import { Image } from "lucide-react";
import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { cn } from "@/lib/utils";

interface CloudinaryScriptContextProps {
  loaded: boolean;
}

interface UploadWidgetProps {
  uwConfig: object;
  setState?: Dispatch<SetStateAction<string[]>>;
  setImage?: Dispatch<SetStateAction<string>>;
  type: "one" | "multiple";
  className?: string;
}

type UploadWidgetCallback = (
  error: string,
  result: { event: string; info: { secure_url: string } }
) => void;

type CreateUploadWidget = (
  options: object,
  callback: UploadWidgetCallback
) => {
  open: () => void;
};

const CloudinaryScriptContext = createContext<CloudinaryScriptContextProps | null>(null);

function UploadWidget({
  uwConfig,
  setState,
  setImage,
  type,
  className,
}: UploadWidgetProps) {
  const [loaded, setLoaded] = useState<boolean>(false);
  

  useEffect(() => {
    if (!loaded) {
      const uwScript = document.getElementById("uw");
      if (!uwScript) {
        const script = document.createElement("script");
        script.setAttribute("async", "");
        script.setAttribute("id", "uw");
        script.src = "https://upload-widget.cloudinary.com/global/all.js";
        script.addEventListener("load", () => setLoaded(true));
        document.body.appendChild(script);
      } else {
        setLoaded(true);
      }
    }
  }, [loaded]);

  const initializeCloudinaryWidget = () => {
    if (loaded) {
      const myWidget = (window as unknown as {
        cloudinary: { createUploadWidget: CreateUploadWidget };
      }).cloudinary.createUploadWidget(uwConfig, (error, result) => {
        if (!error && result && result.event === "success") {
          console.log("Done! Here is the image info: ", result.info);
          if (type === "one" && setImage) {
            setImage(result.info.secure_url);
          } else if (type === "multiple" && setState) {
            setState((prev) => [...prev, result.info.secure_url]);
          }
        }
      });

      document.getElementById("upload_widget")?.addEventListener(
        "click",
        function () {
          myWidget.open();
        },
        false
      );
    }
  };

  return (
    <CloudinaryScriptContext.Provider value={{ loaded }}>
      <button
        id="upload_widget"
        className={cn(
          "w-fit h-fit p-2 bg-green-500 rounded-xl shadow-md shadow-slate-400 text-white",
          className
        )}
        onClick={initializeCloudinaryWidget}
        type="button"
      >
        <Image />
      </button>
    </CloudinaryScriptContext.Provider>
  );
}

export default UploadWidget;
export { CloudinaryScriptContext };
