import { useState, useEffect } from "react";

export function useScrollSpy(ids: string[], offset: number = 0) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const listener = () => {
      const scroll = window.scrollY;
      const position = scroll + offset;

      let active = "";
      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        const top = rect.top + scroll;
        const bottom = top + rect.height;

        if (position >= top && position < bottom) {
          active = id;
          break; // Found the active section
        }
      }
      setActiveId(active);
    };

    listener(); // Check on mount
    window.addEventListener("resize", listener);
    window.addEventListener("scroll", listener);

    return () => {
      window.removeEventListener("resize", listener);
      window.removeEventListener("scroll", listener);
    };
  }, [ids, offset]);

  return activeId;
}


