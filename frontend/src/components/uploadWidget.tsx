
import {
  createContext,
  useEffect,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

interface CloudinaryScriptContextProps {
  loaded: boolean;
}

interface UploadWidgetProps {
  uwConfig: object;
  setState?: Dispatch<SetStateAction<string[]>>;
  setImage?: Dispatch<SetStateAction<string>>;
  type: "one" | "multiple";
  setIsDialogOpen: Dispatch<SetStateAction<boolean>>;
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
  setIsDialogOpen,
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
          setIsDialogOpen(false);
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
        className="cloudinary-button"
        onClick={initializeCloudinaryWidget}
        type="button"
      >
        Browse
      </button>
    </CloudinaryScriptContext.Provider>
  );
}

export default UploadWidget;
export { CloudinaryScriptContext };
