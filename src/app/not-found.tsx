import LocaleRedirect from "@/components/LocaleRedirect";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/locales";

const LOCALE_LIST_JSON = JSON.stringify(LOCALES);

// Points the "Go home" link at the locale already present in the URL, so a real
// 404 under /fr/... sends the visitor back to /fr and not to /en.
const homeLinkScript = `(function(){try{var s=${LOCALE_LIST_JSON};var seg=window.location.pathname.split("/").filter(Boolean)[0];if(s.indexOf(seg)!==-1){var a=document.getElementById("notfound-home");if(a){a.setAttribute("href","/"+seg);}}}catch(e){}})();`;

// This page lives outside the [locale] segment, so it renders inside Next's
// built-in root layout and must NOT declare its own <html>/<body>. Doing so
// nests them inside the layout's and breaks hydration. Styles are inline
// because globals.css is only loaded by the [locale] layout.
export default function NotFound() {
  return (
    <>
      <LocaleRedirect mode="catch-all" />
      {/* The root layout's <body> is shared, so reset its margin from here
          instead of rendering a nested <body> of our own. */}
      <style dangerouslySetInnerHTML={{ __html: "body{margin:0}" }} />
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          background: "#fbf9f4",
          color: "#181349",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p
            style={{
              fontSize: "5rem",
              fontWeight: 800,
              margin: 0,
              background: "linear-gradient(135deg, #7c6dff, #181349, #d4af37)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            404
          </p>
          <h1 style={{ marginTop: "1rem", fontSize: "1.5rem" }}>Page not found</h1>
          <p style={{ color: "#666", marginTop: ".5rem", marginBottom: "2rem" }}>
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <a
            id="notfound-home"
            href={`/${DEFAULT_LOCALE}`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: ".5rem",
              padding: ".75rem 1.75rem",
              borderRadius: 9999,
              background: "#181349",
              color: "white",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            ← Go home
          </a>
        </div>
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: homeLinkScript,
        }}
      />
    </>
  );
}
