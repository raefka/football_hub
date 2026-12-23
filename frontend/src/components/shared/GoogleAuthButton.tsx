import { useEffect, useRef, useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

export function GoogleAuthButton({
  onCredential,
}: {
  onCredential: (credential: string) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(200);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const update = () => {
      const next = Math.min(
        400,
        Math.max(200, Math.round(el.getBoundingClientRect().width))
      );
      setWidth((prev) => (prev === next ? prev : next));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="flex w-full justify-center">
      <GoogleLogin
        onSuccess={(response) => {
          if (response.credential) onCredential(response.credential);
        }}
        theme="outline"
        size="large"
        shape="pill"
        text="continue_with"
        width={width}
      />
    </div>
  );
}
