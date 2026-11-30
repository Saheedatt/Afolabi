import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.tsx";

/**
 * Renders one address to HTML at build time (see scripts/prerender.mjs), so each page's text is in
 * the file Vercel serves. Link previews, search engines and visitors without JavaScript read it;
 * in the browser, main.tsx then draws the live page over it.
 */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
