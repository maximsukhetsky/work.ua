import type { RefObject } from "react";
import { useEffect, useEffectEvent } from "react";

// Calls onClickOutside on a pointer press outside the ref element; listens only while enabled
export const useClickOutside = (
  ref: RefObject<HTMLElement | null>,
  onClickOutside: () => void,
  isEnabled = true,
) => {
  // An Effect Event reads the latest onClickOutside without re-subscribing on every render
  const handlePointerDown = useEffectEvent((event: PointerEvent) => {
    if (event.target instanceof Node && !ref.current?.contains(event.target)) {
      onClickOutside();
    }
  });

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isEnabled]);
};
