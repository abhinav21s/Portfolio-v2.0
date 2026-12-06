import { useEffect, useRef, useState } from "react";
import { Terminal as Xterm } from "@xterm/xterm";
import {
  ChevronRight,
  CornerDownLeft,
  Folder,
  SquareTerminal,
  History,
  Eraser,
} from "lucide-react";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import {
  contacts,
  experience,
  profile,
  projects,
  skillGroups,
} from "../data/portfolio";
import { apps, ids, isApp, useOS, type NavigateApp, type Phase } from "./model";
export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const files: Record<string, string> = {
  "/about.txt": [profile.name, profile.title, ...profile.bio].join("\n\n"),
  "/skills/packages.txt": skillGroups
    .map((g) => g.title + ": " + g.items.map((skill) => skill.name).join(", "))
    .join("\n"),
};
if (profile.education.length)
  files["/education.txt"] = profile.education.join("\n");
for (const p of projects)
  files["/projects/" + slug(p.title) + ".md"] = [
    p.title,
    p.description,
    ...p.features,
    ...p.techStack,
  ].join("\n");
for (const r of experience)
  files["/experience/" + r.id + ".md"] = [
    r.title,
    r.company,
    r.period,
    r.description,
    ...r.achievements,
  ].join("\n");
for (const c of contacts) files["/contact/" + c.id + ".txt"] = c.url;
const paths = Object.keys(files),
  dirs = [
    "/",
    ...new Set(
      paths.map((p) => p.slice(0, p.lastIndexOf("/"))).filter(Boolean),
    ),
  ];
const children = (dir: string) => [
  ...new Set(
    paths
      .filter((p) => p.startsWith(dir === "/" ? "/" : dir + "/"))
      .map((p) =>
        p.slice(dir === "/" ? 1 : dir.length + 1).replace(/\/.*$/, "/"),
      ),
  ),
];
function resolve(cwd: string, arg: string) {
  const parts = (
    arg.startsWith("/") || arg.startsWith("~")
      ? arg.replace(/^~/, "")
      : cwd + "/" + arg
  ).split("/");
  const out: string[] = [];
  for (const p of parts) {
    if (p === "..") out.pop();
    else if (p && p !== ".") out.push(p);
  }
  return "/" + out.join("/");
}
const helpEntries: [string, string][] = [
  ["help", "Show this guide"],
  ["whoami", "Introduce the owner"],
  ...ids.map((id): [string, string] => [id, "Open " + apps[id].name]),
  ["ls", "List directory contents"],
  ["cd", "Change directory"],
  ["pwd", "Show the current path"],
  ["cat", "Read a file"],
  ["tree", "Show the directory tree"],
  ["open", "Open an app or project"],
  ["history", "List previous commands"],
  ["clear", "Clear the terminal"],
  ["date", "Show local date and time"],
  ["neofetch", "Show system information"],
  ["echo", "Print text"],
  ["exit", "Close the terminal"],
  ["lock", "Lock the desktop"],
  ["reboot", "Restart the system"],
  ["shutdown", "Power off"],
];
const commands = helpEntries.map(([name]) => name);

function formatHelp(width: number) {
  const commandWidth =
    Math.max(...commands.map((name) => name.length), "COMMAND".length) + 2;
  const cell = (command: string, description: string) =>
    command.padEnd(commandWidth) + description;
  const entries = helpEntries.map(([name, description]) =>
    cell(name, description),
  );
  const cellWidth = Math.max(...entries.map((entry) => entry.length)) + 4;
  const columns = width >= 2 * cellWidth - 4 ? 2 : 1;
  const rowCount = Math.ceil(entries.length / columns);
  const heading = cell("COMMAND", "DESCRIPTION");
  const rows = [
    columns === 2 ? heading.padEnd(cellWidth) + heading : heading,
    "",
  ];
  for (let i = 0; i < rowCount; i++) {
    const second = columns === 2 ? entries[i + rowCount] : undefined;
    rows.push(second ? entries[i].padEnd(cellWidth) + second : entries[i]);
  }
  return [
    ...rows,
    "",
    "Tab: complete   ↑ / ↓: history",
    "Try: cd projects",
  ].join("\n");
}
const ascii = "     /\\     \n    /  \\    \n   / /\\ \\   \n  /_/  \\_\\  ";
export default function Terminal({
  open,
  end,
  power,
}: {
  open: NavigateApp;
  end: () => void;
  power: (p: Phase) => void;
}) {
  const host = useRef<HTMLDivElement>(null),
    term = useRef<Xterm | null>(null),
    input = useRef<HTMLInputElement>(null);
  const [line, setLine] = useState(""),
    [screenText, announce] = useState("");
  const historyMenu = useRef<HTMLDetailsElement>(null);
  const history = useOS((s) => s.history);
  const idx = useRef(0),
    cwd = useOS((s) => s.cwd);
  useEffect(() => {
    const t = new Xterm({
      disableStdin: true,
      convertEol: true,
      screenReaderMode: true,
      fontSize: 13,
      lineHeight: 1.22,
      theme: {
        background: "#111512",
        foreground: "#e6e8df",
        cursor: "#ff9456",
      },
      fontFamily: "Consolas, monospace",
    });
    const fit = new FitAddon();
    t.loadAddon(fit);
    t.open(host.current!);
    term.current = t;
    t.write(
      "\x1b[38;5;209m" +
        ascii +
        "\x1b[0m\r\nABHINAV.SYS\r\nType help to explore the portfolio.\r\n",
    );
    const observer = new ResizeObserver(() => {
      if (host.current?.clientWidth) fit.fit();
    });
    observer.observe(host.current!);
    idx.current = useOS.getState().history.length;
    return () => {
      observer.disconnect();
      t.dispose();
      term.current = null;
    };
  }, []);
  function run(value: string) {
    const raw = value.trim();
    if (!raw) return;
    const args = (raw.match(/"[^"]*"|'[^']*'|[^\s]+/g) || []).map((s) =>
      s.replace(/^(['"])(.*)\1$/, "$2"),
    );
    const cmd = args.shift()?.toLowerCase() || "",
      arg = args.join(" "),
      path = resolve(cwd, arg),
      t = term.current;
    const history = [...useOS.getState().history, raw].slice(-200);
    useOS.setState({ history });
    idx.current = history.length;
    setLine("");
    const safe = (v: string) => v.replace(/[\x00-\x09\x0b-\x1f\x7f]/g, "");
    t?.writeln("\x1b[38;5;209mguest:" + safe(cwd) + " $\x1b[0m " + safe(raw));
    let out = "";
    if (isApp(cmd)) {
      open(cmd);
    } else
      switch (cmd) {
        case "help":
          out = formatHelp(t?.cols ?? 80);
          break;
        case "whoami":
          out = profile.name + " · " + profile.title + "\n" + profile.tagline;
          break;
        case "ls":
          out = dirs.includes(path)
            ? children(path).join("  ")
            : "Directory unavailable.";
          break;
        case "cd":
          if (!arg || dirs.includes(path))
            useOS.setState({ cwd: arg ? path : "/" });
          else out = "Directory unavailable.";
          break;
        case "pwd":
          out = cwd;
          break;
        case "cat":
          out = files[path] ?? "Choose a file listed by ls.";
          break;
        case "tree":
          out = dirs
            .map(
              (d) =>
                d +
                "\n" +
                children(d)
                  .filter((n) => !n.endsWith("/"))
                  .map((n) => "  └─ " + n)
                  .join("\n"),
            )
            .join("\n");
          break;
        case "open": {
          const id = ids.find((id) =>
            [id, apps[id].name.toLowerCase()].includes(arg.toLowerCase()),
          );
          const p = projects.find((p) =>
            [slug(p.title), p.id].includes(slug(arg.replace(/\.md$/, ""))),
          );
          if (id) open(id);
          else if (p) open("projects", p.id);
          else out = "Choose an application or project by name.";
          break;
        }
        case "clear":
          t?.reset();
          break;
        case "history":
          out = history.join("\n");
          break;
        case "date":
          out = new Date().toLocaleString();
          break;
        case "neofetch":
          out =
            ascii +
            "\nOS: ABHINAV.SYS\nUser: Guest\nOwner: " +
            profile.name +
            "\nShell: Portfolio Shell\nPower: 100% · Active";
          break;
        case "echo":
          out = arg;
          break;
        case "exit":
          end();
          break;
        case "lock":
          power("lock");
          break;
        case "reboot":
          power("boot");
          break;
        case "shutdown":
          power("shutdown");
          break;
        default:
          out = "Command not found. Type help to list commands.";
      }
    if (out) t?.writeln(safe(out));
    announce(out);
    input.current?.focus();
  }
  return (
    <section className="shell">
      <header className="shell-bar">
        <div className="shell-identity">
          <span>
            <SquareTerminal size={20} />
          </span>
          <div>
            <strong>Portfolio shell</strong>
            <small>guest@abhinav</small>
          </div>
        </div>
        <div className="shell-tools">
          <details
            className="shell-history"
            ref={historyMenu}
            onKeyDown={(e) => {
              if (e.key === "Escape" && historyMenu.current?.open) {
                e.stopPropagation();
                historyMenu.current.open = false;
                historyMenu.current.querySelector("summary")?.focus();
              }
            }}
            onBlur={(e) => {
              if (
                !e.currentTarget.contains(e.relatedTarget) &&
                historyMenu.current
              )
                historyMenu.current.open = false;
            }}
          >
            <summary>
              <History size={15} /> History
            </summary>
            <div className="shell-history-menu" aria-label="Recent commands">
              {history.length ? (
                [...new Set([...history].reverse())]
                  .slice(0, 15)
                  .map((command) => (
                    <button
                      key={command}
                      onClick={() => {
                        setLine(command);
                        idx.current = history.length;
                        if (historyMenu.current)
                          historyMenu.current.open = false;
                        input.current?.focus();
                      }}
                    >
                      {command}
                    </button>
                  ))
              ) : (
                <small>No commands yet.</small>
              )}
            </div>
          </details>
          <button
            aria-label="Clear terminal output"
            title="Clear output"
            onClick={() => run("clear")}
          >
            <Eraser size={16} />
          </button>
        </div>
      </header>
      <div className="termout" ref={host} />
      <span className="sr-only" role="status">
        {screenText}
      </span>
      <footer className="shell-console">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(line);
          }}
        >
          <div className="command-context">
            <span>Working directory</span>
            <span>
              <Folder size={12} /> ~{cwd === "/" ? "" : cwd}
            </span>
          </div>
          <div className="command-line">
            <label htmlFor="command" aria-label="Command prompt">
              <ChevronRight size={19} />
            </label>
            <input
              placeholder="Type a command…"
              id="command"
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              ref={input}
              value={line}
              onChange={(e) => setLine(e.target.value)}
              onKeyDown={(e) => {
                const { history } = useOS.getState();
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  idx.current = Math.min(
                    history.length,
                    Math.max(0, idx.current + (e.key === "ArrowUp" ? -1 : 1)),
                  );
                  setLine(history[idx.current] || "");
                }
                if (e.key === "Tab" && !e.shiftKey && line) {
                  const parts = line.split(" "),
                    last = parts.pop() || "";
                  const options = parts.length
                    ? parts[0] === "open"
                      ? [...ids, ...projects.map((p) => slug(p.title))]
                      : children(cwd)
                    : commands;
                  const hit = options.find(
                    (n) => n.startsWith(last) && n !== last,
                  );
                  if (hit) {
                    e.preventDefault();
                    setLine([...parts, hit].join(" "));
                  }
                }
              }}
            />
            <button
              type="submit"
              aria-label="Run command"
              disabled={!line.trim()}
            >
              Run <CornerDownLeft size={14} />
            </button>
          </div>
        </form>
        <div className="suggest">
          <small>Shortcuts</small>
          {["help", "ls", "projects", "neofetch"].map((s) => (
            <button key={s} onClick={() => run(s)}>
              {s}
            </button>
          ))}
        </div>
      </footer>
    </section>
  );
}
