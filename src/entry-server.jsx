// Build-time render of each page to HTML (used by scripts/build-meta.mjs), so
// search engines and link previews get the full page content without running
// JavaScript. The browser then takes over the same markup (see main.jsx).
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}
