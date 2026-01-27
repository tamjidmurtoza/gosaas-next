// utils/hooks/useAosInit.ts
import { useEffect } from "react";
import Aos from "aos";

export const useAosInit = () => {
  useEffect(() => {
    // Initialize AOS
    Aos.init({ once: true });
  }, []);
};
