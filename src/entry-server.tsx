import { Writable } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import Root from './Root'
import { ServerPathContext } from './lib/router'

/**
 * Build-time prerender entry (used only by vite-plugins/seo.ts, never shipped to the browser).
 * Resolves with the full HTML of `path`, after every lazy page chunk has loaded.
 */
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = ''
    const sink = new Writable({
      write(chunk, _encoding, done) {
        html += chunk.toString()
        done()
      },
    })
    sink.on('finish', () => resolve(html))
    const stream = renderToPipeableStream(
      <ServerPathContext.Provider value={path}>
        <Root />
      </ServerPathContext.Provider>,
      {
        onAllReady() { stream.pipe(sink) },
        onShellError: reject,
        // fail the build on any render error so a broken page is never published silently
        onError: reject,
      },
    )
  })
}
