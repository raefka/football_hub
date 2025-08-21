import { useEffect } from "react";

const LiveMatches = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://ls.soccersapi.com/widget/res/w_default/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      <div id="ls-widget" data-w="w_default" className="livescore-widget"></div>
    </div>
  );
}

export default LiveMatches