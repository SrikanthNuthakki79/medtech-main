import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { DEFAULT_ENABLED_PATHS, WORKSPACE_STORAGE_KEY } from "@/nav/workspaceConfig";

function loadEnabled() {
  try {
    const raw = localStorage.getItem(WORKSPACE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : DEFAULT_ENABLED_PATHS;
  } catch {
    return DEFAULT_ENABLED_PATHS;
  }
}

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [enabled, setEnabled] = useState(loadEnabled);
  const [pickerOpen, setPickerOpen] = useState(false);

  const persist = useCallback((next) => {
    setEnabled(next);
    try {
      localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // localStorage unavailable — state still updates for this session
    }
  }, []);

  const toggle = useCallback(
    (path) => {
      persist(enabled.includes(path) ? enabled.filter((p) => p !== path) : [...enabled, path]);
    },
    [enabled, persist]
  );

  const isEnabled = useCallback((path) => enabled.includes(path), [enabled]);
  const openPicker = useCallback(() => setPickerOpen(true), []);
  const closePicker = useCallback(() => setPickerOpen(false), []);

  const value = useMemo(
    () => ({ enabled, isEnabled, toggle, pickerOpen, openPicker, closePicker }),
    [enabled, isEnabled, toggle, pickerOpen, openPicker, closePicker]
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}
