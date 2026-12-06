import { useEffect, useState } from "react";
import Markdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BookOpen,
  Code2,
  FileText,
  Folder,
  GitBranch,
  Star,
} from "lucide-react";

interface Metadata {
  full_name: string;
  description: string | null;
  default_branch: string;
  stargazers_count: number;
  language: string | null;
}
interface Entry {
  name: string;
  path: string;
  type: string;
  html_url: string;
  encoding?: string;
  content?: string;
}
type Result<T> = { url: string; data?: T; error?: string };

function useGitHub<T>(url: string) {
  const [result, setResult] = useState<Result<T>>();
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      setResult({ url, error: "GitHub took too long to respond." });
    }, 15000);
    fetch(url, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok)
          throw new Error(
            response.status === 404
              ? "This content is unavailable."
              : "GitHub could not load this content. Try refreshing or open it on GitHub.",
          );
        const data: T = await response.json();
        if (!controller.signal.aborted) setResult({ url, data });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setResult({ url, error: error.message });
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [url]);
  return result?.url === url ? result : undefined;
}

function decodeFile(entry: Entry) {
  if (entry.encoding !== "base64" || entry.content === undefined) return null;
  try {
    const bytes = Uint8Array.from(atob(entry.content), (c) => c.charCodeAt(0));
    if (bytes.includes(0)) return null;
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

function FileContent({
  file,
  repo,
  branch,
}: {
  file: Entry;
  repo: string;
  branch: string;
}) {
  const text = decodeFile(file);
  if (text === null)
    return (
      <p>
        This file has no text preview.{" "}
        <a href={file.html_url} target="_blank" rel="noreferrer">
          View file on GitHub
        </a>
      </p>
    );
  if (!/\.(md|markdown|mdown)$/i.test(file.name))
    return <pre className="repo-source">{text}</pre>;
  const path = file.path.split("/").map(encodeURIComponent).join("/");
  const blob = repo + "/blob/" + encodeURIComponent(branch) + "/" + path;
  const raw =
    "https://raw.githubusercontent.com" +
    new URL(repo).pathname +
    "/" +
    encodeURIComponent(branch) +
    "/" +
    path;
  return (
    <div className="repo-markdown">
      <Markdown
        remarkPlugins={[remarkGfm]}
        urlTransform={(value, key) => {
          const safe = defaultUrlTransform(value);
          if (!safe) return "";
          try {
            return new URL(safe, key === "src" ? raw : blob).href;
          } catch {
            return "";
          }
        }}
        components={{
          a: (props) => (
            <a
              href={props.href}
              title={props.title}
              target="_blank"
              rel="noreferrer"
            >
              {props.children}
            </a>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}

export default function RepositoryView({ url }: { url: string }) {
  const repo = url.replace(/\/+$/, "");
  const api = "https://api.github.com/repos" + new URL(repo).pathname;
  const metadata = useGitHub<Metadata>(api);
  const [tab, setTab] = useState<"readme" | "files">("readme");
  const [path, setPath] = useState("");
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const result = useGitHub<Entry | Entry[]>(
    api +
      (tab === "readme"
        ? "/readme"
        : "/contents" + (path ? "/" + encodedPath : "")),
  );
  const data = result?.data,
    meta = metadata?.data;
  return (
    <article aria-label="GitHub repository" className="repo-reader">
      <header>
        <Code2 size={19} />
        <h3>{meta?.full_name || new URL(repo).pathname.slice(1)}</h3>
      </header>
      {meta?.description && <p>{meta.description}</p>}
      {meta && (
        <small>
          <GitBranch size={13} /> {meta.default_branch} · <Star size={13} />{" "}
          {meta.stargazers_count} {meta.language && " · " + meta.language}
        </small>
      )}
      <div className="switches repo-tabs">
        <button
          aria-pressed={tab === "readme"}
          onClick={() => setTab("readme")}
        >
          <BookOpen size={14} /> README
        </button>
        <button aria-pressed={tab === "files"} onClick={() => setTab("files")}>
          <Folder size={14} /> Files
        </button>
      </div>
      {tab === "files" && path && (
        <div className="repo-path">
          <button
            onClick={() => setPath(path.split("/").slice(0, -1).join("/"))}
          >
            ← Parent folder
          </button>
          <code>{path}</code>
        </div>
      )}
      {!result ? (
        <p role="status">Loading from GitHub…</p>
      ) : result.error ? (
        <p role="status">{result.error}</p>
      ) : Array.isArray(data) ? (
        data.length ? (
          [...data]
            .sort(
              (a, b) =>
                Number(b.type === "dir") - Number(a.type === "dir") ||
                a.name.localeCompare(b.name),
            )
            .map((entry) => (
              <button
                className="repo-entry"
                key={entry.path}
                onClick={() => setPath(entry.path)}
              >
                {entry.type === "dir" ? (
                  <Folder size={16} />
                ) : (
                  <FileText size={16} />
                )}{" "}
                {entry.name}
              </button>
            ))
        ) : (
          <p>This directory is empty.</p>
        )
      ) : (
        data &&
        (meta ? (
          <FileContent file={data} repo={repo} branch={meta.default_branch} />
        ) : metadata?.error ? (
          <p>
            {metadata.error}{" "}
            <a href={data.html_url} target="_blank" rel="noreferrer">
              View file on GitHub
            </a>
          </p>
        ) : (
          <p role="status">Loading repository…</p>
        ))
      )}
    </article>
  );
}
