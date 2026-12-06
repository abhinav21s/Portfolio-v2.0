import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryFull,
  Check,
  LoaderCircle,
  CornerDownLeft,
  Fingerprint,
  Power,
  Wifi,
} from "lucide-react";
import { flushSync } from "react-dom";
import { clock, useOS, chime } from "./model";
import { profile } from "../data/portfolio";
export function Brand() {
  return (
    <span className="brand">
      <img src="/monogram.svg" alt="" />
      ABHINAV<span>.SYS</span>
    </span>
  );
}
export function Terrain() {
  const wall = useOS((s) => s.prefs.wallpaper);
  return (
    <div aria-hidden="true" className={"landscape " + wall}>
      <div className="stars" />
      <div className="terrain" />
    </div>
  );
}
const stages = [
  "Loading system environment",
  "Mounting project directory",
  "Loading user profile",
  "Starting desktop environment",
];
export function Startup({ now, enter }: { now: Date; enter: () => void }) {
  const { phase, power, prefs } = useOS();
  const [step, setStep] = useState(0);
  const swipe = useRef(0);
  const [unlocking, setUnlocking] = useState(false);
  const unlockStarted = useRef(false);
  function unlock() {
    if (unlockStarted.current) return;
    unlockStarted.current = true;
    if (prefs.reduced || matchMedia("(prefers-reduced-motion: reduce)").matches)
      enter();
    else if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => flushSync(enter));
    } else setUnlocking(true);
  }
  useEffect(() => {
    if (!unlocking) return;
    const timer = window.setTimeout(enter, 320);
    return () => window.clearTimeout(timer);
  }, [unlocking, enter]);
  useEffect(() => {
    if (phase === "shutdown") {
      const timer = setTimeout(() => power("power"), 400);
      return () => clearTimeout(timer);
    }
    if (phase !== "boot") return;
    setStep(0);
    const interval = setInterval(() => setStep((n) => n + 1), 280);
    const timer = setTimeout(() => power("lock"), 1450);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [phase, power]);
  function start() {
    chime();
    power("boot");
  }
  useLayoutEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        !e.repeat &&
        e.key === "Enter" &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        if (phase === "power") start();
        if (phase === "lock") unlock();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase, enter, prefs.reduced]);
  return (
    <main
      className={"startup" + (unlocking ? " unlocking" : "")}
      onTouchStart={(e) => (swipe.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (
          phase === "lock" &&
          swipe.current - e.changedTouches[0].clientY > 55
        )
          unlock();
      }}
    >
      <Terrain />
      <header className="startbar">
        <Brand />
        <div className="status">
          {phase === "lock" ? (
            <>
              <Wifi size={15} />
              <BatteryFull size={19} /> 100%
            </>
          ) : (
            <>
              <i />
              {phase === "power"
                ? "System standby"
                : phase === "boot"
                  ? "Booting"
                  : "Powering off"}
            </>
          )}
        </div>
      </header>
      <div className={"intro " + phase} key={phase}>
        {phase === "power" ? (
          <>
            <div className="eyebrow">
              <span className="dash" /> SYSTEM STARTUP
            </div>
            <h1>
              ABHINAV<span>.SYS</span>
            </h1>
            <p>Explore the system. Discover the engineer.</p>
            <button className="powerbtn" onClick={start}>
              <Power size={19} /> Power on{" "}
              <kbd>
                Enter <CornerDownLeft size={12} />
              </kbd>
            </button>
            <button className="skip" onClick={enter}>
              Skip to desktop <ArrowRight size={15} />
            </button>
          </>
        ) : phase === "lock" ? (
          <>
            <h1 className="clock">{clock(now, prefs.hour12)}</h1>
            <p>
              {now.toLocaleDateString(undefined, {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <button className="guest" onClick={unlock} disabled={unlocking}>
              <Fingerprint size={34} /> Guest{" "}
              <small>Click or press Enter to unlock</small>
            </button>
          </>
        ) : phase === "boot" ? (
          <>
            <Brand />
            <div className="bootlog" role="status">
              {stages.slice(0, step + 1).map((s, index) => (
                <div key={s}>
                  {index < step ? (
                    <Check className="boot-check" size={15} />
                  ) : (
                    <LoaderCircle className="boot-spinner" size={15} />
                  )}{" "}
                  {s}
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <Power />
            <h2>Shutting down</h2>
          </>
        )}
      </div>
      <footer className="startfoot">
        <span>
          <i />{" "}
          {phase === "power"
            ? "Awaiting power input"
            : phase === "lock"
              ? "Session locked"
              : phase === "boot"
                ? "Initializing"
                : "Ending session"}
        </span>
        <span>
          {now.toLocaleDateString(undefined, {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}{" "}
          <em>/</em> {clock(now, prefs.hour12)}
        </span>
      </footer>
    </main>
  );
}
