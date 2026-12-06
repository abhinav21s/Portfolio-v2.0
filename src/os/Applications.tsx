import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Check,
  ExternalLink,
  File,
  Folder,
  FolderOpen,
  MapPin,
  RotateCw,
  Search,
  Wifi,
} from "lucide-react";
import {
  contacts,
  experience,
  interests,
  milestones,
  profile,
  projects,
  skillGroups,
} from "../data/portfolio";
import type { Project } from "../data/types";
import { useOS, type NavigateApp } from "./model";

export function About() {
  return (
    <article className="page">
      <div className="profile">
        {profile.photo && <img src={profile.photo} alt={profile.name} />}
        <div>
          <img className="mini-logo" src="/monogram.svg" alt="ABHINAV.SYS" />
          <h2>{profile.name}</h2>
          <p>{profile.title}</p>
          <small>
            <MapPin size={13} />
            {profile.location}
          </small>
        </div>
      </div>
      <h3>About me</h3>
      {profile.bio.map((t) => (
        <p key={t}>{t}</p>
      ))}
      <Tags values={profile.interests} />
      {profile.education.length > 0 && (
        <>
          <h3>Education</h3>
          {profile.education.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </>
      )}
      {interests.length > 0 && (
        <>
          <h3>Beyond engineering</h3>
          {interests.map((i) => (
            <details key={i.id}>
              <summary>{i.title}</summary>
              <p>{i.description}</p>
            </details>
          ))}
        </>
      )}
    </article>
  );
}
function Tags({ values }: { values: string[] }) {
  return (
    <div className="tags">
      {values.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Updates() {
  return (
    <article className="page">
      <h2>Experience</h2>
      {experience.map((r) => (
        <details key={r.id}>
          <summary>
            <Check size={16} />
            <span>
              <small>
                {r.ongoing ? "Active" : "Installed"} · {r.period}
              </small>
              <strong>{r.title}</strong>
              {r.company}
            </span>
          </summary>
          <p>
            {r.type} · {r.location}
          </p>
          <p>{r.description}</p>
          <ul>
            {r.achievements.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </details>
      ))}
      {milestones.map((m) => (
        <details key={m.id}>
          <summary>
            <span>
              <small>Milestone · {m.period}</small>
              <strong>{m.title}</strong>
              {m.organization}
            </span>
          </summary>
          <p>{m.description}</p>
        </details>
      ))}
      {!experience.length && !milestones.length && (
        <p>No updates published yet.</p>
      )}
    </article>
  );
}
function Filters({
  query,
  setQuery,
  category,
  setCategory,
  categories,
  label,
}: {
  query: string;
  setQuery: (s: string) => void;
  category: string;
  setCategory: (s: string) => void;
  categories: string[];
  label: string;
}) {
  return (
    <div className="filters">
      <label>
        <Search size={16} />
        <input
          aria-label={"Search " + label}
          placeholder={"Search " + label + "…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <select
        aria-label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
export function Packages({ open }: { open: NavigateApp }) {
  const [q, Q] = useState(""),
    [cat, C] = useState("");
  const groups = skillGroups
    .filter((g) => !cat || g.title === cat)
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => i.toLowerCase().includes(q.toLowerCase())),
    }))
    .filter((g) => g.items.length);
  return (
    <article className="page">
      <h2>Technical skills</h2>
      <Filters
        query={q}
        setQuery={Q}
        category={cat}
        setCategory={C}
        categories={skillGroups.map((g) => g.title)}
        label="packages"
      />
      {groups.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          {g.note && <p>{g.note}</p>}
          <div className="packages">
            {g.items.map((i) => {
              const related = projects.filter((p) =>
                p.techStack.some((t) => t.toLowerCase() === i.toLowerCase()),
              );
              return (
                <details key={i}>
                  <summary>
                    <Box size={15} />
                    {i}
                  </summary>
                  <small>
                    {g.title} · {g.note || "Portfolio skill"}
                  </small>
                  {related.map((p) => (
                    <button
                      className="linkbtn"
                      key={p.id}
                      onClick={() => open("projects", p.id)}
                    >
                      {p.title}
                      <ArrowUpRight size={13} />
                    </button>
                  ))}
                </details>
              );
            })}
          </div>
        </section>
      ))}
      {!groups.length && <p>No matching packages.</p>}
    </article>
  );
}
export function Projects({ id, open }: { id?: string; open: NavigateApp }) {
  const [q, Q] = useState(""),
    [cat, C] = useState("");
  const p = projects.find((p) => p.id === id);
  const filtered = projects.filter(
    (p) =>
      (!cat || p.category === cat) &&
      [p.title, p.tagline, ...p.techStack]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  if (p)
    return (
      <article className="page">
        <button className="back" onClick={() => open("projects")}>
          <ArrowLeft size={15} />
          All projects
        </button>
        <div className="project-detail">
          <section>
            <small>{p.category}</small>
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <Tags values={p.techStack} />
            <h3>Key features</h3>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {p.challenges && (
              <details>
                <summary>Engineering challenges</summary>
                <p>{p.challenges}</p>
              </details>
            )}
            {p.results && <p>{p.results}</p>}
            {p.status && <small>{p.status}</small>}
          </section>
          <Preview key={p.id} p={p} />
        </div>
      </article>
    );
  return (
    <article className="page">
      <h2>Engineering projects</h2>
      {id && <p>This project is no longer listed.</p>}
      <Filters
        label="projects or technologies"
        query={q}
        setQuery={Q}
        category={cat}
        setCategory={C}
        categories={[...new Set(projects.map((p) => p.category))]}
      />
      <div className="tiles">
        {filtered.map((p) => (
          <button key={p.id} onClick={() => open("projects", p.id)}>
            <FolderOpen size={30} />
            <strong>{p.title}</strong>
            <small>{p.tagline}</small>
          </button>
        ))}
      </div>
      {!filtered.length && (
        <p>No matching projects. Try another search or category.</p>
      )}
    </article>
  );
}
interface Repo {
  description: string;
  language: string;
  files: { name: string; type: string; html_url: string }[];
}
function Preview({ p }: { p: Project }) {
  const [mode, M] = useState(p.links.demo ? "website" : "repository"),
    [loaded, L] = useState(false),
    [rev, R] = useState(0),
    [repo, S] = useState<Repo | null>(null),
    [error, E] = useState(false),
    [expanded, X] = useState(false);
  const url = mode === "website" ? p.links.demo : p.links.github;
  useEffect(() => {
    if (!loaded || mode !== "repository" || !url) return;
    const abort = new AbortController();
    const fetchJson = async (path: string) => {
      const r = await fetch(
        "https://api.github.com/repos" +
          new URL(url).pathname.replace(/\/$/, "") +
          path,
        { signal: abort.signal },
      );
      if (!r.ok) throw Error();
      return r.json();
    };
    Promise.all([fetchJson(""), fetchJson("/contents")])
      .then(([meta, files]) => {
        if (!abort.signal.aborted)
          S({ description: meta.description, language: meta.language, files });
      })
      .catch(() => {
        if (!abort.signal.aborted) E(true);
      });
    return () => abort.abort();
  }, [loaded, mode, rev, url]);
  if (!url) return null;
  function reset() {
    E(false);
    S(null);
    R((n) => n + 1);
  }
  return (
    <section className={"preview " + (expanded ? "expanded" : "")}>
      <div className="switches">
        {[p.links.demo && "website", p.links.github && "repository"]
          .filter(Boolean)
          .map((m) => (
            <button
              key={String(m)}
              aria-pressed={mode === m}
              onClick={() => {
                M(String(m));
                L(false);
                reset();
              }}
            >
              {m === "website" ? "Live website" : "Source code"}
            </button>
          ))}
      </div>
      <small className="address">{url}</small>
      {!loaded ? (
        <button className="action" onClick={() => L(true)}>
          Load preview
        </button>
      ) : (
        <>
          <div className="toolbar">
            <button onClick={reset} aria-label="Refresh preview">
              <RotateCw size={15} />
            </button>
            <button onClick={() => X(!expanded)}>
              {expanded ? "Collapse" : "Expand"}
            </button>
          </div>
          {mode === "website" && !error ? (
            <iframe
              key={rev}
              title={p.title + " live preview"}
              src={url}
              sandbox="allow-scripts allow-forms allow-same-origin"
              referrerPolicy="no-referrer"
              onError={() => E(true)}
            />
          ) : error ? (
            <p>Preview unavailable.</p>
          ) : repo ? (
            <>
              <p>{repo.description}</p>
              <small>{repo.language}</small>
              {repo.files.map((f) => (
                <a
                  className="repo-file"
                  key={f.name}
                  href={f.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {f.type === "dir" ? <Folder size={14} /> : <File size={14} />}{" "}
                  {f.name}
                </a>
              ))}
            </>
          ) : (
            <p role="status">Loading repository…</p>
          )}
        </>
      )}
      {loaded && mode === "website" && (
        <small>
          Some sites restrict embedded viewing. Open the website directly if the
          preview is unavailable.
        </small>
      )}
      <a href={url} target="_blank" rel="noreferrer">
        Open {mode} <ExternalLink size={13} />
      </a>
    </section>
  );
}
export function Network({
  initial,
  consumed,
}: {
  initial: string;
  consumed: () => void;
}) {
  const [id, I] = useState(""),
    [subject, S] = useState(""),
    [body, B] = useState(""),
    [ready, R] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    c = contacts.find((c) => c.id === id);
  useEffect(() => {
    if (initial) {
      I(initial);
      S("");
      B("");
      consumed();
    }
  }, [initial, consumed]);
  useEffect(() => {
    if (c) dialog.current?.showModal();
  }, [c]);
  const close = () => dialog.current?.close();
  return (
    <article className="page">
      <h2>Network connections</h2>
      <p>Select a contact channel to connect with {profile.name}.</p>
      {contacts.map((c) => (
        <button
          key={c.id}
          className="networkrow"
          onClick={() => {
            I(c.id);
            S("");
            B("");
          }}
        >
          <Wifi />
          <span>
            <strong>{c.label}</strong>
            <small>{c.description}</small>
          </span>
          <ArrowUpRight size={16} />
        </button>
      ))}
      {!contacts.length && <p>No contact channels published.</p>}
      <p className="connection" key={ready} role="status">
        {ready}
      </p>
      <dialog
        aria-label="Contact connection"
        ref={dialog}
        onClose={() => I("")}
      >
        {c && (
          <>
            <Wifi />
            <h3>
              {c.kind === "email"
                ? "Establish communication"
                : "Connect to " + c.label + "?"}
            </h3>
            <p>{c.description}</p>
            {c.kind === "email" && (
              <>
                <p>{c.url}</p>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(c.url);
                      R("Email address copied.");
                    } catch {
                      R("Select the address to copy it.");
                    }
                  }}
                >
                  Copy address
                </button>
                <p role="status">{ready}</p>
                <label>
                  Subject
                  <input value={subject} onChange={(e) => S(e.target.value)} />
                </label>
                <label>
                  Message
                  <textarea value={body} onChange={(e) => B(e.target.value)} />
                </label>
              </>
            )}
            <div className="toolbar">
              <button onClick={close}>Cancel</button>
              <a
                className="action"
                target={c.kind === "email" ? undefined : "_blank"}
                rel="noreferrer"
                href={
                  c.kind === "email"
                    ? "mailto:" +
                      c.url +
                      "?subject=" +
                      encodeURIComponent(subject) +
                      "&body=" +
                      encodeURIComponent(body)
                    : c.url
                }
                onClick={() => {
                  R(c.label + " connection ready.");
                  close();
                }}
              >
                {c.kind === "email" ? "Open email" : "Connect"}
              </a>
            </div>
          </>
        )}
      </dialog>
    </article>
  );
}
export function Settings() {
  const { prefs, setPref, message } = useOS();
  return (
    <article className="page">
      <h2>Environment settings</h2>
      <h3>Appearance</h3>
      <label className="setting">
        Theme
        <select
          value={prefs.theme}
          onChange={(e) => {
            setPref("theme", e.target.value);
            message("Theme updated");
          }}
        >
          {["dark", "light", "system"].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <h3>Wallpaper</h3>
      <div className="wallchoices">
        {["ember", "tundra", "lunar"].map((w) => (
          <button
            aria-pressed={prefs.wallpaper === w}
            key={w}
            onClick={() => {
              setPref("wallpaper", w);
              message("Wallpaper updated");
            }}
          >
            <img src={"/" + w + ".svg"} alt="" />
            {w}
          </button>
        ))}
      </div>
      <h3>Sound</h3>
      <Toggle label="Portfolio sounds" field="sound" />
      <Volume />
      <h3>Date and time</h3>
      <Toggle label="12-hour clock" field="hour12" />
      <Toggle label="Show date in system bar" field="showDate" />
      <h3>Accessibility</h3>
      <Toggle label="Reduce motion" field="reduced" />
      <Toggle label="Reduce transparency" field="opaque" />
      <Toggle label="Larger text" field="large" />
      <h3>About this system</h3>
      <img className="mini-logo" src="/monogram.svg" alt="" />
      <p>ABHINAV.SYS · {profile.name}’s interactive engineering portfolio.</p>
      <small>
        Ctrl + K opens applications. Ctrl + backtick opens Terminal. Escape
        closes menus.
      </small>
    </article>
  );
}
export function Toggle({
  label,
  field,
}: {
  label: string;
  field: "sound" | "hour12" | "showDate" | "reduced" | "opaque" | "large";
}) {
  const { prefs, setPref } = useOS();
  return (
    <label className="setting">
      {label}
      <input
        type="checkbox"
        checked={prefs[field]}
        onChange={(e) => setPref(field, e.target.checked)}
      />
    </label>
  );
}
export function Volume() {
  const { prefs, setPref } = useOS();
  return (
    <label className="setting">
      Portfolio volume
      <input
        aria-label="Portfolio volume"
        type="range"
        min="0"
        max="1"
        step=".05"
        value={prefs.volume}
        onChange={(e) => setPref("volume", Number(e.target.value))}
      />
    </label>
  );
}
