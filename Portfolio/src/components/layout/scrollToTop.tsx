import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Starts each newly opened page at the top. Back and Forward keep the reader's
 * place, and addresses with a # go to their section.
 */
export default function ScrollToTop() {
  const { key, hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    if (type !== "POP" && !hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [key, hash, type]);

  return null;
}
