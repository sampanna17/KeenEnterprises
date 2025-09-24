import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top ONLY when navigating between routes
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
