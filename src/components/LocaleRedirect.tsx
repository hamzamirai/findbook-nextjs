import { DEFAULT_LOCALE, LOCALES } from "@/lib/locales";

const STORAGE_KEY = "findbook_locale";

/**
 * Builds a synchronous inline script that resolves the visitor's locale and
 * replaces the current URL with the localized equivalent.
 *
 * It runs while the HTML is still being parsed, so the redirect happens before
 * anything is painted. `mode: "catch-all"` additionally inspects the current
 * pathname and only redirects when the first segment is not a supported locale,
 * which makes it safe to run on the 404 page without looping.
 */
function buildScript(mode: "always" | "catch-all", path: string) {
  const locales = JSON.stringify(LOCALES);
  const target = JSON.stringify(path);

  const resolveLocale = `
    var supported=${locales};
    var locale=null;
    try{var saved=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(saved&&supported.indexOf(saved)!==-1){locale=saved;}}catch(e){}
    if(!locale){
      var lang=(navigator.languages&&navigator.languages[0])||navigator.language||"${DEFAULT_LOCALE}";
      var code=String(lang).toLowerCase().split("-")[0];
      locale=supported.indexOf(code)!==-1?code:"${DEFAULT_LOCALE}";
    }`;

  if (mode === "always") {
    return `(function(){try{${resolveLocale}
    window.location.replace("/"+locale+${target}+window.location.search+window.location.hash);
  }catch(e){window.location.replace("/${DEFAULT_LOCALE}"+${target});}})();`;
  }

  return `(function(){try{
    var supportedCheck=${locales};
    var segments=window.location.pathname.split("/").filter(Boolean);
    if(segments.length&&supportedCheck.indexOf(segments[0])!==-1){return;}
    if(segments.length&&/^[a-z]{2}(-[a-zA-Z]{2,4})?$/.test(segments[0])){segments.shift();}
    ${resolveLocale}
    var rest=segments.length?"/"+segments.join("/"):"";
    window.location.replace("/"+locale+rest+window.location.search+window.location.hash);
  }catch(e){}})();`;
}

export default function LocaleRedirect({
  mode = "always",
  path = "",
}: {
  /** "always" redirects unconditionally, "catch-all" only for unknown locales. */
  mode?: "always" | "catch-all";
  /** Path appended after the locale segment, e.g. "/privacy". */
  path?: string;
}) {
  const redirectScript = (
    <script dangerouslySetInnerHTML={{ __html: buildScript(mode, path) }} />
  );

  // Catch-all lives inside the 404 page, which already sits in a document.
  if (mode === "catch-all") return redirectScript;

  // "always" pages render nothing else, so they declare the document shell
  // themselves, otherwise the static export emits HTML with no <!DOCTYPE>.
  return (
    <html lang={DEFAULT_LOCALE}>
      <body style={{ margin: 0 }}>
        {redirectScript}
        <>
          <noscript>
            <meta httpEquiv="refresh" content={`0; url=/${DEFAULT_LOCALE}${path}`} />
          </noscript>
          {/* Keeps a real element in the tree so the exported HTML still gets a
              document shell, and gives no-JS visitors something to click. */}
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
            <a href={`/${DEFAULT_LOCALE}${path}`} style={{ color: "#181349" }}>
              Continue to Find Book
            </a>
          </div>
        </>
      </body>
    </html>
  );
}
