import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  BatteryFull,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Lock,
  Maximize2,
  Minus,
  Power,
  RotateCw,
  Search,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Wifi,
  X,
} from "lucide-react";
import { contacts, profile, projects } from "../data/portfolio";
import {
  apps,
  chime,
  clock,
  ids,
  isApp,
  useOS,
  type AppId,
  type NavigateApp,
  type Phase,
  type Win,
} from "./model";
import {
  About,
  Network,
  Packages,
  Projects,
  Settings,
  Toggle,
  Updates,
  Volume,
} from "./Applications";
import { Brand, Startup, Terrain } from "./Startup";
const Terminal = lazy(() => import("./Terminal"));
type Panel =
  | ""
  | "launcher"
  | "calendar"
  | "quick"
  | "power"
  | "notifications"
  | "network"
  | "context";
function Calendar({ now }: { now: Date }) {
  const [offset, setOffset] = useState(0),
    first = new Date(now.getFullYear(), now.getMonth() + offset, 1),
    count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  return (
    <>
      <div className="toolbar">
        <button
          aria-label="Previous month"
          onClick={() => setOffset(offset - 1)}
        >
          <ChevronLeft />
        </button>
        <strong>
          {first.toLocaleDateString(undefined, {
            month: "long",
            year: "numeric",
          })}
        </strong>
        <button aria-label="Next month" onClick={() => setOffset(offset + 1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="calendar">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <small key={d}>{d}</small>
        ))}
        {Array.from({ length: first.getDay() }, (_, i) => (
          <span key={"pad" + i} />
        ))}
        {Array.from({ length: count }, (_, i) => (
          <span
            className={!offset && i + 1 === now.getDate() ? "today" : ""}
            key={i}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <small>
        {now.toLocaleString(undefined, {
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </small>
    </>
  );
}
function Launcher({ open }: { open: NavigateApp }) {
  const [query, setQuery] = useState(""),
    [selected, setSelected] = useState(0);
  const list = ids.filter((id) =>
    [id, apps[id].name, apps[id].desc]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <div
      className="launcher"
      onKeyDown={(e) => {
        if (!list.length) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          setSelected(
            (selected + (e.key === "ArrowDown" ? 1 : -1) + list.length) %
              list.length,
          );
        }
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
          e.preventDefault();
          open(list[selected]);
        }
      }}
    >
      <label>
        <Search size={16} />
        <input
          autoFocus
          placeholder="Search applications…"
          aria-label="Search applications"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
        />
      </label>
      {list.map((id, i) => {
        const a = apps[id];
        return (
          <button
            data-selected={selected === i}
            key={id}
            onClick={() => open(id)}
          >
            <a.icon />
            <span>
              <strong>{a.name}</strong>
              <small>{a.desc}</small>
            </span>
          </button>
        );
      })}
      {!list.length && <p>No matching applications.</p>}
      <small>↑ ↓ to browse · Enter to open</small>
    </div>
  );
}
function WindowFrame({
  w,
  active,
  focus,
  end,
  min,
  children,
}: {
  w: Win;
  active: boolean;
  focus: () => void;
  end: () => void;
  min: () => void;
  children: React.ReactNode;
}) {
  const update = useOS((s) => s.update),
    frame = useRef<HTMLElement>(null),
    drag = useRef<{ x: number; y: number } | null>(null);
  const app = apps[w.id];
  function bounds(x: number, y: number) {
    const el = frame.current,
      parent = el?.parentElement;
    if (!el || !parent) return { x, y };
    return {
      x: Math.max(0, Math.min(x, parent.clientWidth - el.offsetWidth)),
      y: Math.max(0, Math.min(y, parent.clientHeight - el.offsetHeight)),
    };
  }
  useLayoutEffect(() => {
    if (w.max || w.min) return;
    function clamp() {
      if (window.innerWidth <= 680) return;
      const p = bounds(w.x, w.y);
      if (p.x !== w.x || p.y !== w.y) update(w.id, p);
    }
    clamp();
    window.addEventListener("resize", clamp);
    return () => window.removeEventListener("resize", clamp);
  }, [w, update]);
  return (
    <motion.section
      ref={frame}
      role="region"
      aria-label={app.name}
      hidden={w.min}
      className={"window " + (w.max ? "max " : "") + (active ? "active" : "")}
      style={{ left: w.x, top: w.y }}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.16 }}
      onFocusCapture={focus}
      onPointerDownCapture={focus}
    >
      <div
        className="titlebar"
        onDoubleClick={(e) => {
          if (!(e.target as HTMLElement).closest("button"))
            update(w.id, { max: !w.max });
        }}
        onPointerDown={(e) => {
          if (
            w.max ||
            window.innerWidth <= 680 ||
            (e.target as HTMLElement).closest("button")
          )
            return;
          drag.current = { x: e.clientX - w.x, y: e.clientY - w.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current)
            update(
              w.id,
              bounds(e.clientX - drag.current.x, e.clientY - drag.current.y),
            );
        }}
        onPointerUp={() => (drag.current = null)}
        onLostPointerCapture={() => (drag.current = null)}
      >
        <app.icon size={16} />
        <strong>{app.name}</strong>
        <div>
          <button aria-label={"Minimize " + app.name} onClick={min}>
            <Minus />
          </button>
          <button
            className="maximize"
            aria-label={(w.max ? "Restore " : "Maximize ") + app.name}
            onClick={() => update(w.id, { max: !w.max })}
          >
            <Maximize2 />
          </button>
          <button aria-label={"Close " + app.name} onClick={end}>
            <X />
          </button>
        </div>
      </div>
      <div className="windowbody">{children}</div>
    </motion.section>
  );
}
export default function Desktop() {
  const os = useOS(),
    { phase, prefs, windows } = os,
    nav = useNavigate(),
    loc = useLocation(),
    navType = useNavigationType();
  const [now, setNow] = useState(() => new Date()),
    [panel, setPanel] = useState<Panel>(""),
    [point, setPoint] = useState({ x: 0, y: 0 }),
    [toast, setToast] = useState(""),
    [systemLight, setSystemLight] = useState(
      () => matchMedia("(prefers-color-scheme: light)").matches,
    );
  const [channel, setChannel] = useState("");
  const [project, setProject] = useState<string | undefined>(() => {
    try {
      return sessionStorage.getItem("sys.project") || undefined;
    } catch {
      return undefined;
    }
  });
  const first = useRef(true),
    frontWindow = windows.filter((w) => !w.min).at(-1),
    active = frontWindow?.id,
    panelRef = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    const media = matchMedia("(prefers-color-scheme: light)"),
      change = () => setSystemLight(media.matches);
    media.addEventListener("change", change);
    return () => {
      clearInterval(t);
      media.removeEventListener("change", change);
    };
  }, []);
  useLayoutEffect(() => {
    const [, route, detail] = loc.pathname.split("/");
    if (isApp(route)) {
      useOS.getState().power("desktop");
      useOS.getState().show(route);
      if (route === "projects") {
        try {
          const selected = detail ? decodeURIComponent(detail) : undefined;
          setProject(selected);
          if (projects.some((p) => p.id === selected))
            useOS.getState().update("projects", { max: true });
        } catch {
          setProject(undefined);
        }
      }
    } else if (
      navType === "POP" &&
      !first.current &&
      useOS.getState().phase === "desktop" &&
      location.pathname === "/"
    ) {
      useOS.setState((s) => ({
        windows: s.windows.map((w) => ({ ...w, min: true })),
      }));
    }
    first.current = false;
  }, [loc.key, loc.pathname, navType]);
  useEffect(() => {
    try {
      if (project) sessionStorage.setItem("sys.project", project);
      else sessionStorage.removeItem("sys.project");
    } catch {}
  }, [project]);
  const open: NavigateApp = useCallback(
    (id, p) => {
      setPanel("");
      chime();
      useOS.getState().show(id);
      const path = "/" + id + (p ? "/" + encodeURIComponent(p) : "");
      if (id === "projects") setProject(p);
      if (location.pathname !== path) nav(path);
    },
    [nav],
  );
  function focus(id: AppId) {
    if (
      useOS
        .getState()
        .windows.filter((w) => !w.min)
        .at(-1)?.id !== id
    ) {
      os.show(id);
      nav(
        "/" +
          id +
          (id === "projects" && project
            ? "/" + encodeURIComponent(project)
            : ""),
        {
          replace: true,
        },
      );
    }
  }
  function hide(id: AppId, min: boolean) {
    if (min) os.update(id, { min: true });
    else os.close(id);
    if (id === active) {
      const next = useOS
        .getState()
        .windows.filter((w) => !w.min)
        .at(-1)?.id;
      nav(
        next
          ? "/" +
              next +
              (next === "projects" && project
                ? "/" + encodeURIComponent(project)
                : "")
          : "/",
        { replace: true },
      );
    }
  }
  function power(p: Phase) {
    setPanel("");
    if (p !== "lock") setProject(undefined);
    os.power(p);
    nav("/", { replace: true });
  }
  const enter = useCallback(() => {
    chime();
    const s = useOS.getState();
    s.power("desktop");
    s.message("Welcome to ABHINAV.SYS");
    const current = s.windows.filter((w) => !w.min).at(-1)?.id;
    if (current)
      nav(
        "/" +
          current +
          (current === "projects" && project
            ? "/" + encodeURIComponent(project)
            : ""),
        { replace: true },
      );
  }, [nav, project]);
  function toggle(p: Panel) {
    trigger.current = document.activeElement as HTMLElement;
    setPanel(panel === p ? "" : p);
  }
  useEffect(() => {
    if (!panel) return;
    const dismiss = (e: PointerEvent) => {
      if (
        !panelRef.current?.contains(e.target as Node) &&
        !(e.target as HTMLElement).closest("[data-panel]")
      )
        setPanel("");
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [panel]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (phase !== "desktop" || document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") {
        setPanel("");
        trigger.current?.focus();
      }
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanel((p) => (p === "launcher" ? "" : "launcher"));
      }
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        open("terminal");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase, open]);
  useEffect(() => {
    setToast(os.notice);
    if (os.notice) {
      const timer = setTimeout(() => setToast(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [os.notice]);
  const theme =
    prefs.theme === "system" ? (systemLight ? "light" : "dark") : prefs.theme;
  return (
    <MotionConfig reducedMotion={prefs.reduced ? "always" : "user"}>
      <div
        className={
          "system " +
          theme +
          (prefs.reduced ? " reduced" : "") +
          (prefs.opaque ? " opaque" : "") +
          (prefs.large ? " large" : "")
        }
      >
        <AnimatePresence initial={false}>
          {phase !== "desktop" && (
            <Startup key="startup" now={now} phase={phase} enter={enter} />
          )}
        </AnimatePresence>
        {phase === "desktop" && (
          <main className={"desktop" + (frontWindow?.max ? " fullscreen" : "")}>
            <Terrain />
            <header className="sysbar">
              <button
                data-panel
                onClick={() => toggle("launcher")}
                aria-label="Application launcher"
              >
                <Brand />
                <span className="appword">Applications</span>
              </button>
              <small>{active ? apps[active].name : "Desktop"}</small>
              <button
                data-panel
                className="datetime"
                aria-label="Calendar"
                onClick={() => toggle("calendar")}
              >
                {prefs.showDate && (
                  <span>
                    {now.toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    ·{" "}
                  </span>
                )}
                {clock(now, prefs.hour12)}
              </button>
              <div className="tray">
                <button
                  data-panel
                  aria-label="Wi-Fi contact channels"
                  onClick={() => toggle("network")}
                >
                  <Wifi />
                </button>
                <button
                  data-panel
                  aria-label="Quick settings"
                  onClick={() => toggle("quick")}
                >
                  {prefs.sound ? <Volume2 /> : <VolumeX />}
                  <span className="battery">
                    <BatteryFull />
                    100%
                  </span>
                  <SlidersHorizontal />
                </button>
                <button
                  data-panel
                  aria-label="Notifications"
                  onClick={() => toggle("notifications")}
                >
                  <Bell />
                </button>
                <button
                  data-panel
                  aria-label="Power menu"
                  onClick={() => toggle("power")}
                >
                  <Power />
                </button>
              </div>
            </header>
            <div
              className="workspace"
              onContextMenu={(e) => {
                if ((e.target as HTMLElement).closest("button,.window")) return;
                e.preventDefault();
                setPoint({
                  x: Math.min(e.clientX, innerWidth - 222),
                  y: Math.min(e.clientY, innerHeight - 250),
                });
                setPanel("context");
              }}
            >
              <div className="shortcuts">
                {ids.map((id) => {
                  const a = apps[id];
                  return (
                    <button
                      key={id}
                      onClick={() =>
                        open(id, id === "projects" ? project : undefined)
                      }
                    >
                      <span className={"appicon " + id}>
                        <a.icon />
                      </span>
                      <strong>{a.name}</strong>
                      <small>{a.desc}</small>
                    </button>
                  );
                })}
              </div>
              <section className="welcome">
                <span className="eyebrow">GUEST DESKTOP</span>
                <h1>
                  Hello, I’m {profile.name.split(" ")[0]}
                  <b>.</b>
                </h1>
                <p>{profile.title}</p>
                <small>{profile.interests.join(" / ")}</small>
              </section>
              <AnimatePresence>
                {windows.map((w) => (
                  <WindowFrame
                    key={w.id}
                    w={w}
                    active={active === w.id}
                    focus={() => focus(w.id)}
                    min={() => hide(w.id, true)}
                    end={() => hide(w.id, false)}
                  >
                    {w.id === "about" ? (
                      <About />
                    ) : w.id === "projects" ? (
                      <Projects id={project} open={open} />
                    ) : w.id === "skills" ? (
                      <Packages open={open} />
                    ) : w.id === "experience" ? (
                      <Updates />
                    ) : w.id === "contact" ? (
                      <Network
                        initial={channel}
                        consumed={() => setChannel("")}
                      />
                    ) : w.id === "settings" ? (
                      <Settings />
                    ) : (
                      <Suspense fallback={<p>Starting terminal…</p>}>
                        <Terminal
                          open={open}
                          power={power}
                          end={() => hide(w.id, false)}
                        />
                      </Suspense>
                    )}
                  </WindowFrame>
                ))}
              </AnimatePresence>
            </div>
            <nav className="dock" aria-label="Application dock">
              <button
                data-panel
                aria-label="Search applications"
                onClick={() => toggle("launcher")}
              >
                <Grid2X2 />
              </button>
              {ids.map((id) => {
                const a = apps[id],
                  w = windows.find((w) => w.id === id);
                return (
                  <button
                    className={w ? (w.min ? "minimized" : "running") : ""}
                    title={a.name}
                    aria-label={a.name}
                    key={id}
                    onClick={() =>
                      open(id, id === "projects" ? project : undefined)
                    }
                  >
                    <a.icon />
                  </button>
                );
              })}
            </nav>
            {panel && (
              <div
                className={"panel " + panel}
                ref={panelRef}
                role="region"
                aria-label={panel + " panel"}
                style={
                  panel === "context"
                    ? { left: point.x, top: point.y }
                    : undefined
                }
              >
                {panel === "launcher" ? (
                  <Launcher open={open} />
                ) : panel === "calendar" ? (
                  <Calendar now={now} />
                ) : panel === "quick" ? (
                  <>
                    <h3>Quick settings</h3>
                    <button onClick={() => setPanel("network")}>
                      <Wifi />
                      Contact channels
                    </button>
                    <Toggle label="Portfolio sounds" field="sound" />
                    <Volume />
                    <button
                      onClick={() =>
                        os.setPref("theme", theme === "dark" ? "light" : "dark")
                      }
                    >
                      Switch to {theme === "dark" ? "light" : "dark"} theme
                    </button>
                    <small>
                      <BatteryFull /> 100% · Fully charged
                    </small>
                    <button onClick={() => setPanel("notifications")}>
                      Notifications
                    </button>
                    <button onClick={() => open("settings")}>
                      Open Settings
                    </button>
                    <button onClick={() => setPanel("power")}>
                      Power menu
                    </button>
                  </>
                ) : panel === "power" ? (
                  <>
                    <button onClick={() => power("lock")}>
                      <Lock />
                      Lock
                    </button>
                    <button onClick={() => power("boot")}>
                      <RotateCw />
                      Restart
                    </button>
                    <button onClick={() => power("shutdown")}>
                      <Power />
                      Shut down
                    </button>
                  </>
                ) : panel === "network" ? (
                  <>
                    <h3>Contact channels</h3>
                    {contacts.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          setChannel(c.id);
                          open("contact");
                        }}
                      >
                        <Wifi />
                        {c.label}
                      </button>
                    ))}
                    <button onClick={() => open("contact")}>
                      Open Network
                    </button>
                  </>
                ) : panel === "notifications" ? (
                  <>
                    <h3>Notifications</h3>
                    <p>{os.notice || "No new notifications."}</p>
                    {os.notice && (
                      <button onClick={() => os.message("")}>Dismiss</button>
                    )}
                  </>
                ) : (
                  <>
                    {(
                      ["terminal", "projects", "settings", "about"] as AppId[]
                    ).map((id) => (
                      <button key={id} onClick={() => open(id)}>
                        {id === "settings"
                          ? "Wallpaper & appearance"
                          : apps[id].name}
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
            {toast && !panel && (
              <aside className="toast" role="status">
                <Check size={15} />
                {toast}
                <button
                  aria-label="Dismiss notification"
                  onClick={() => os.message("")}
                >
                  <X size={13} />
                </button>
              </aside>
            )}
          </main>
        )}
      </div>
    </MotionConfig>
  );
}
