// hooks/use-mobile.ts
import { useEffect, useState } from "react";

export function useMobile(forceAllDevices = false) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (forceAllDevices) {
      setIsMobile(false);
      return;
    }
    const checkMobile = () => window.innerWidth < 768;
    setIsMobile(checkMobile());
    window.addEventListener("resize", () => setIsMobile(checkMobile()));
    return () => window.removeEventListener("resize", () => setIsMobile(checkMobile()));
  }, [forceAllDevices]);

  return isMobile;
}