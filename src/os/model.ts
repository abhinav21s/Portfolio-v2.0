import { create } from "zustand";
import {
  UserRound,
  FolderOpen,
  History,
  Boxes,
  SquareTerminal,
  Wifi,
  Settings2,
} from "lucide-react";

export const apps = {
  about: { name: "System Info", desc: "About me", icon: UserRound },
  projects: {
    name: "Project Explorer",
    desc: "Engineering projects",
    icon: FolderOpen,
  },
  experience: {
    name: "Update History",
    desc: "Professional experience",
    icon: History,
  },
  skills: { name: "Package Manager", desc: "Technical skills", icon: Boxes },
  terminal: {
    name: "Terminal",
    desc: "Interactive shell",
    icon: SquareTerminal,
  },
  contact: { name: "Network", desc: "Contact & profiles", icon: Wifi },
  settings: {
    name: "Settings",
    desc: "Personalize your desktop",
    icon: Settings2,
  },
};
export type AppId = keyof typeof apps;
export const ids = Object.keys(apps) as AppId[];
export const isApp = (s: string): s is AppId => ids.includes(s as AppId);
export type Phase = "power" | "boot" | "lock" | "desktop" | "shutdown";
export interface Win {
  id: AppId;
  x: number;
  y: number;
  min: boolean;
  max: boolean;
}
interface Session {
  phase: Phase;
  windows: Win[];
  cwd: string;
  history: string[];
}
const defaults = {
  theme: "dark",
  wallpaper: "ember",
  sound: false,
  volume: 0.25,
  hour12: false,
  showDate: true,
  reduced: false,
  opaque: false,
  large: false,
};
type Prefs = typeof defaults;
function read<T>(
  storage: "localStorage" | "sessionStorage",
  key: string,
  fallback: T,
): T {
  try {
    return { ...fallback, ...JSON.parse(window[storage].getItem(key) || "{}") };
  } catch {
    return fallback;
  }
}
const fresh: Session = { phase: "power", windows: [], cwd: "/", history: [] };
const session = read("sessionStorage", "sys.session", fresh);
export const useOS = create<
  Session & {
    prefs: Prefs;
    notice: string;
    message: (s: string) => void;
    setPref: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void;
    show: (id: AppId) => void;
    update: (id: AppId, patch: Partial<Win>) => void;
    close: (id: AppId) => void;
    power: (phase: Phase) => void;
  }
>((set) => ({
  ...session,
  prefs: read("localStorage", "sys.prefs", defaults),
  notice: "",
  message: (notice) => set({ notice }),
  setPref: (key, value) =>
    set((s) => ({ prefs: { ...s.prefs, [key]: value } })),
  show: (id) =>
    set((s) => {
      const current = s.windows.find((w) => w.id === id);
      return {
        windows: [
          ...s.windows.filter((w) => w.id !== id),
          current
            ? { ...current, min: false }
            : {
                id,
                x: Math.min(160, 32 + s.windows.length * 22),
                y: 20 + s.windows.length * 12,
                min: false,
                max: false,
              },
        ],
      };
    }),
  update: (id, patch) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, ...patch } : w)),
    })),
  close: (id) =>
    set((s) => ({ windows: s.windows.filter((w) => w.id !== id) })),
  power: (phase) =>
    set(
      phase === "boot" || phase === "shutdown"
        ? { ...fresh, phase, notice: "" }
        : { phase },
    ),
}));
useOS.subscribe((s, prev) => {
  try {
    if (s.prefs !== prev.prefs)
      localStorage.setItem("sys.prefs", JSON.stringify(s.prefs));
    const { phase, windows, cwd, history } = s;
    if (
      phase !== prev.phase ||
      windows !== prev.windows ||
      cwd !== prev.cwd ||
      history !== prev.history
    )
      sessionStorage.setItem(
        "sys.session",
        JSON.stringify({ phase, windows, cwd, history }),
      );
  } catch {
    /* Storage can be disabled by the visitor. */
  }
});
export function chime() {
  const { sound, volume } = useOS.getState().prefs;
  if (!sound || !volume) return;
  try {
    const ctx = new AudioContext(),
      osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.frequency.value = 440;
    gain.gain.setValueAtTime(volume * 0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.onended = () => {
      void ctx.close();
    };
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch {
    /* Sound is optional. */
  }
}
export const clock = (d: Date, hour12: boolean) =>
  d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hour12,
  });
export type NavigateApp = (id: AppId, project?: string) => void;
