import { useEffect } from "react";
import { usePathname } from "next/navigation";

export const useScrollToTopOnLoad = () => {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
};
