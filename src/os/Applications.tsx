import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Check,
  ExternalLink,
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
import { SystemSelect } from "./SystemSelect";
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
      <SystemSelect
        label="Category"
        value={category}
        onChange={setCategory}
        options={[
          { value: "", label: "All categories" },
          ...categories.map((c) => ({ value: c, label: c })),
        ]}
      />
    </div>
  );
}
export function Packages({ open }: { open: NavigateApp }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("");
  const groups = skillGroups
    .filter((g) => !category || g.title === category)
    .map((g) => ({
      ...g,
      items: g.items.filter((i) =>
        i.name.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((g) => g.items.length);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  return (
    <article className="page package-catalog">
      <header className="catalog-title">
        <span className="catalog-symbol">
          <Box size={24} />
        </span>
        <div>
          <h2>Technical skills</h2>
          <small>
            {count} {count === 1 ? "package" : "packages"} · {groups.length}{" "}
            {groups.length === 1 ? "category" : "categories"}
          </small>
        </div>
      </header>
      <Filters
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        categories={skillGroups.map((group) => group.title)}
        label="packages"
      />
      {groups.map((group) => (
        <section
          key={group.title}
          aria-label={group.title}
          className="package-group"
        >
          <header>
            <h3>{group.title}</h3>
            <span aria-label={group.items.length + " packages"}>
              {group.items.length}
            </span>
          </header>
          {group.note && <p className="package-note">{group.note}</p>}
          <ul className="package-list">
            {group.items.map((skill) => {
              const related = projects.filter((project) =>
                project.techStack.some(
                  (tech) => tech.toLowerCase() === skill.name.toLowerCase(),
                ),
              );
              return (
                <li key={skill.name} className="package-row">
                  <strong>{skill.name}</strong>
                  <div>
                    {skill.description && <p>{skill.description}</p>}
                    {related.length > 0 && (
                      <details className="package-projects">
                        <summary>
                          {related.length} related{" "}
                          {related.length === 1 ? "project" : "projects"}
                        </summary>
                        {related.map((project) => (
                          <button
                            key={project.id}
                            onClick={() => open("projects", project.id)}
                          >
                            {project.title} <ArrowUpRight size={13} />
                          </button>
                        ))}
                      </details>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {!count && <p>No matching packages.</p>}
    </article>
  );
}
export function Projects({ id, open }: { id?: string; open: NavigateApp }) {
  const [query, setQuery] = useState(""),
    [category, setCategory] = useState("");
  const p = projects.find((p) => p.id === id);
  const filtered = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      [p.title, p.tagline, ...p.techStack]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  if (p)
    return (
      <article
        className={
          "project-detail" +
          (p.links.demo || p.links.github ? "" : " details-only")
        }
      >
        <section className="page project-info">
          <button className="back" onClick={() => open("projects")}>
            <ArrowLeft size={15} />
            All projects
          </button>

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
      </article>
    );
  return (
    <article className="page">
      <h2>Engineering projects</h2>
      {id && <p>This project is no longer listed.</p>}
      <Filters
        label="projects or technologies"
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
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
const RepositoryView = lazy(() => import("./RepositoryView"));

function RepositoryLink({ url }: { url: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      Open on GitHub <ExternalLink size={14} />
    </a>
  );
}
function Preview({ p }: { p: Project }) {
  const { demo, github } = p.links;
  const [view, setView] = useState(demo ? "live" : "github");
  const [revision, setRevision] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  useEffect(() => {
    if (view !== "live" || !demo || status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("error"), 15000);
    return () => window.clearTimeout(timer);
  }, [view, demo, revision, status]);
  if (!demo && !github) return null;
  return (
    <section className="preview" aria-label="Project preview">
      <div className="preview-controls">
        <div className="switches">
          {demo && (
            <button
              aria-pressed={view === "live"}
              onClick={() => {
                if (view !== "live") setStatus("loading");
                setView("live");
              }}
            >
              Live website
            </button>
          )}
          {github && (
            <button
              aria-pressed={view === "github"}
              onClick={() => setView("github")}
            >
              GitHub
            </button>
          )}
        </div>
        <button
          aria-label="Refresh preview"
          onClick={() => {
            setStatus("loading");
            setRevision((n) => n + 1);
          }}
        >
          <RotateCw size={15} />
        </button>
        {github && <RepositoryLink url={github} />}
        {demo && (
          <a href={demo} target="_blank" rel="noopener noreferrer">
            Open website <ExternalLink size={14} />
          </a>
        )}
      </div>
      <small className="address">{view === "github" ? github : demo}</small>
      <div className="preview-content">
        {view === "github" && github ? (
          <Suspense fallback={<p role="status">Opening repository…</p>}>
            <RepositoryView key={revision} url={github} />
          </Suspense>
        ) : status === "error" ? (
          <p>Preview unavailable.</p>
        ) : (
          <>
            {status === "loading" && <p role="status">Loading website…</p>}
            <iframe
              key={revision}
              title={p.title + " live preview"}
              src={demo}
              sandbox="allow-scripts allow-forms allow-same-origin"
              referrerPolicy="no-referrer"
              onLoad={() => setStatus("ready")}
              onError={() => setStatus("error")}
            />
          </>
        )}
      </div>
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
  const [id, setContactId] = useState(""),
    [subject, setSubject] = useState(""),
    [body, setBody] = useState(""),
    [ready, setStatus] = useState("");
  const dialog = useRef<HTMLDialogElement>(null),
    c = contacts.find((c) => c.id === id);
  useEffect(() => {
    if (initial) {
      setContactId(initial);
      setSubject("");
      setBody("");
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
            setContactId(c.id);
            setSubject("");
            setBody("");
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
        onClose={() => setContactId("")}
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
                      setStatus("Email address copied.");
                    } catch {
                      setStatus("Select the address to copy it.");
                    }
                  }}
                >
                  Copy address
                </button>
                <p role="status">{ready}</p>
                <label>
                  Subject
                  <input
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </label>
                <label>
                  Message
                  <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                  />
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
                  setStatus(c.label + " connection ready.");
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
      <div className="setting">
        Theme
        <SystemSelect
          label="Theme"
          value={prefs.theme}
          options={["dark", "light", "system"].map((value) => ({
            value,
            label: value[0].toUpperCase() + value.slice(1),
          }))}
          onChange={(value) => {
            setPref("theme", value);
            message("Theme updated");
          }}
        />
      </div>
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
