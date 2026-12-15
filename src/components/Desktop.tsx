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
