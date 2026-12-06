import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryFull,
  CornerDownLeft,
  Fingerprint,
  Power,
  Wifi,
} from "lucide-react";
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
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) {
        if (phase === "power") start();
        if (phase === "lock") enter();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [phase, enter]);
  return (
    <main
      className="startup"
      onTouchStart={(e) => (swipe.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (
          phase === "lock" &&
          swipe.current - e.changedTouches[0].clientY > 55
        )
          enter();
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
              <span className="dash" /> PERSONAL OPERATING SYSTEM
            </div>
            <h1>
              ABHINAV<span>.SYS</span>
            </h1>
            <p>{profile.name}’s engineering portfolio</p>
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
            <button className="guest" onClick={enter}>
              <Fingerprint size={34} /> Guest{" "}
              <small>Click or press Enter to unlock</small>
            </button>
          </>
        ) : phase === "boot" ? (
          <>
            <Brand />
            <div className="bootlog" role="status">
              {stages.slice(0, step + 1).map((s) => (
                <div key={s}>
                  <b>✓</b> {s}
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
