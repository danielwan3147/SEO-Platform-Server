import { useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

function OnPageChecker() {
  const [url, setUrl] = useState("");
  const [useHeadless, setUseHeadless] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/on-page-check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim(), useHeadless }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Request failed");
        return;
      }
      if (data.success && data.data) {
        setResult(data.data);
      } else {
        setError(data.error || "No data returned");
      }
    } catch (err) {
      setError(err.message || "Could not reach the server. Is it running on " + API_BASE + "?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>On-Page Checker</h1>
      <form className="on-page-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="url">URL</label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
            disabled={loading}
          />
        </div>
        <div className="form-group form-group-inline">
          <input
            id="use-headless"
            type="checkbox"
            checked={useHeadless}
            onChange={(e) => setUseHeadless(e.target.checked)}
            disabled={loading}
          />
          <label htmlFor="use-headless">
            Use headless browser (for JavaScript-rendered pages)
          </label>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Analysing…" : "Analyse"}
        </button>
      </form>

      {error && (
        <div className="on-page-error" role="alert">
          {error}
        </div>
      )}

      {result && (
        <section className="on-page-result">
          <h2>SEO data</h2>
          <dl className="seo-dl">
            <dt>Title</dt>
            <dd>{result.title ?? "—"}</dd>

            <dt>Meta description</dt>
            <dd>{result.metaDescription ?? "—"}</dd>

            <dt>Meta robots</dt>
            <dd>{result.metaRobots ?? "—"}</dd>

            <dt>Canonical</dt>
            <dd>{result.canonical ?? "—"}</dd>

            <dt>Viewport</dt>
            <dd>{result.viewport ?? "—"}</dd>

            <dt>Lang</dt>
            <dd>{result.lang ?? "—"}</dd>

            <dt>OG title</dt>
            <dd>{result.ogTitle ?? "—"}</dd>

            <dt>OG image</dt>
            <dd>{result.ogImage ?? "—"}</dd>

            <dt>Word count</dt>
            <dd>{result.wordCount ?? "—"}</dd>

            <dt>Images</dt>
            <dd>{result.imageCount ?? 0} total, {result.imagesWithoutAlt ?? 0} without alt</dd>

            <dt>H1</dt>
            <dd>
              {result.h1?.length ? (
                <ul>{result.h1.map((t, i) => <li key={i}>{t}</li>)}</ul>
              ) : (
                "—"
              )}
            </dd>

            <dt>H2</dt>
            <dd>
              {result.h2?.length ? (
                <ul>{result.h2.map((t, i) => <li key={i}>{t}</li>)}</ul>
              ) : (
                "—"
              )}
            </dd>

            <dt>H3</dt>
            <dd>
              {result.h3?.length ? (
                <ul>{result.h3.map((t, i) => <li key={i}>{t}</li>)}</ul>
              ) : (
                "—"
              )}
            </dd>
          </dl>
        </section>
      )}
    </div>
  );
}

export default OnPageChecker;
