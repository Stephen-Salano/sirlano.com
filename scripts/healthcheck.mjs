// Docker HEALTHCHECK: exits 0 when the server answers /healthz with 200. Uses node:http so the slim image needs no curl.
import { get } from 'node:http'

const port = process.env.NITRO_PORT || process.env.PORT || '3000'
const request = get(`http://127.0.0.1:${port}/healthz`, { signal: AbortSignal.timeout(4000) }, (response) => {
  if (response.statusCode !== 200) process.exitCode = 1
  response.resume()
})
request.on('error', () => {
  process.exitCode = 1
})
