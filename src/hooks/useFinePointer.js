import { useEffect, useState } from "react";

const finePointerQuery = "(pointer: fine) and (hover: hover)";

export function useFinePointer() {
  const [isFinePointer, setIsFinePointer] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return false;
    }

    return window.matchMedia(finePointerQuery).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(finePointerQuery);

    function handleChange(event) {
      setIsFinePointer(event.matches);
    }

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return isFinePointer;
}
