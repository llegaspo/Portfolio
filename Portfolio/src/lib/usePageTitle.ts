import { useEffect } from "react";

/** Names the browser tab. Leaving the page puts back the title from index.html. */
export function usePageTitle(title: string) {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} | Jed Lordy Legaspo`;
    return () => {
      document.title = before;
    };
  }, [title]);
}
