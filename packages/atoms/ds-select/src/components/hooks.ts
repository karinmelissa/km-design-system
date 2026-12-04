import { useEffect } from "atomico";

/**
 * Listens to clicks on the document while `isOpen` is true (used to close the list
 * on an outside click). One stable listener per opening, removed on close/unmount.
 */
export const useClickListenerEffect = ({
  isOpen,
  callback,
}: {
  isOpen: boolean;
  callback: (event: MouseEvent) => void;
}): void => {
  useEffect(() => {
    if (!isOpen) return;
    // Keep one reference: removeEventListener only removes the exact function
    // that was added, so an inline arrow here would leak a listener per opening.
    const handleClick = (event: MouseEvent) => callback(event);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [isOpen]);
};
