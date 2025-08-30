import { useEffect, useState } from "react";

export function useImageLoader({ source }: { source: string }) {
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = source;
    img.onload = () => {
      setLoader(false);
    };
  }, [source]);

  return { loader };
}
