// useScrollSpy.js — tracks which section is currently in view
import { useState, useEffect } from "react";

export default function useScrollSpy(ids, offset = 100) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const listener = () => {
      const scrollPosition = window.scrollY + offset;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener("scroll", listener, { passive: true });
    listener();
    return () => window.removeEventListener("scroll", listener);
  }, [ids, offset]);

  return activeId;
}
