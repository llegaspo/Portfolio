import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const STORAGE_KEY = "scroll-positions";

/** Where the reader was in each history entry. A reload keeps them. */
const positions = new Map<string, number>(
  (() => {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]");
    } catch {
      return []; // Storage is blocked or damaged, so start fresh.
    }
  })(),
);

const jumpTo = (top: number) => window.scrollTo({ top, behavior: "instant" });

/**
 * Starts new pages at the top, opens addresses with a # at their section, and
 * puts readers back where they were on Back, Forward and reload.
 *
 * The browser can do the last part, but it does it badly here: it animates the
 * trip because of the smooth scrolling in index.css, and with a # in the address
 * it can return to the section instead of the reader's place.
 */
export default function ScrollKeeper() {
  const location = useLocation();
  const type = useNavigationType();
  const entry = useRef<string | null>(null);

  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    const firstPage = entry.current === null;
    const known: string | undefined = history.state?.scrollEntry;
    entry.current = known ?? `${Date.now()}-${Math.random()}`;
    if (!known)
      history.replaceState({ ...history.state, scrollEntry: entry.current }, "");

    const saved = positions.get(entry.current);
    if (saved !== undefined) {
      jumpTo(saved);
    } else if (firstPage || type !== "POP") {
      const section = document.getElementById(location.hash.slice(1));
      if (section) section.scrollIntoView({ behavior: "instant" });
      else jumpTo(0);
    }
    // Otherwise a link on this page was clicked, and the browser is scrolling there.

    // Pages that are never scrolled need a saved place too.
    positions.set(entry.current, window.scrollY);
  }, [location, type]);

  useEffect(() => {
    const remember = () => {
      // The address changes before React does. Until it catches up, this scroll
      // belongs to the next entry and must not replace the place in this one.
      if (entry.current && history.state?.scrollEntry === entry.current)
        positions.set(entry.current, window.scrollY);
    };
    const save = () => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...positions]));
      } catch {
        // Storage is blocked. Only reloading loses the reader's place.
      }
    };
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("scroll", remember);
      window.removeEventListener("pagehide", save);
    };
  }, []);

  return null;
}
