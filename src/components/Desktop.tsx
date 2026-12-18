import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type WindowState = "normal" | "minimized";

type Entry = { label: string; state: WindowState };

type Desktop = {
  windows: Record<string, Entry>;
  setState: (id: string, label: string, state: WindowState) => void;
  forget: (id: string) => void;
  // The taskbar stays hidden until someone first presses a window button
  awake: boolean;
};

const DesktopContext = createContext<Desktop>({
  windows: {},
  setState: () => {},
  forget: () => {},
  awake: false,
});

export function DesktopProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<string, Entry>>({});
  const [awake, setAwake] = useState(false);

  const setState = useCallback(
    (id: string, label: string, state: WindowState) => {
      setAwake(true);
      setWindows((prev) => ({ ...prev, [id]: { label, state } }));
    },
    [],
  );

  // Windows that leave the page (navigation) leave the taskbar too
  const forget = useCallback((id: string) => {
    setWindows((prev) => {
      if (!(id in prev)) return prev;
      const { [id]: _gone, ...rest } = prev;
      return rest;
    });
  }, []);

  const value = useMemo(
    () => ({ windows, setState, forget, awake }),
    [windows, setState, forget, awake],
  );

  return (
    <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>
  );
}

export function useDesktop() {
  return useContext(DesktopContext);
}

// A minimized window's button on the taskbar
export function taskButton(id: string) {
  return document.querySelector(`[data-task="${CSS.escape(id)}"]`);
}

// Windows 98's minimize/restore animation: a copy of the title bar slides and
// shrinks from the window onto its taskbar button, or grows back out of it
export function flyCaption(bar: Element, from: DOMRect, to: DOMRect) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ghost = document.createElement("div");
  ghost.className = "win98";
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed",
    zIndex: "100",
    pointerEvents: "none",
  });
  const copy = bar.cloneNode(true) as HTMLElement;
  Object.assign(copy.style, {
    boxSizing: "border-box",
    height: "100%",
    overflow: "hidden",
  });
  ghost.append(copy);
  document.body.append(ghost);

  const box = (r: DOMRect) => ({
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
  });
  const run = ghost.animate([box(from), box(to)], {
    duration: 250,
    easing: "linear",
  });
  run.onfinish = run.oncancel = () => ghost.remove();
}
