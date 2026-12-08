// One-time helper to get a Spotify refresh token for the listening page.
//
// 1. Create an app at https://developer.spotify.com/dashboard
//    and add this Redirect URI: http://127.0.0.1:8888/callback
// 2. Run:  SPOTIFY_CLIENT_ID=xxx SPOTIFY_CLIENT_SECRET=yyy node scripts/spotify-token.mjs
// 3. Open the printed URL, approve, and copy the refresh token into .env.local
//    (and into your hosting provider's environment variables).

import http from "node:http"

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env
if (!id || !secret) {
  console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first.")
  process.exit(1)
}

const REDIRECT = "http://127.0.0.1:8888/callback"
const SCOPES = "user-top-read user-read-currently-playing"

const authUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({ client_id: id, response_type: "code", redirect_uri: REDIRECT, scope: SCOPES })

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT)
  if (url.pathname !== "/callback") return res.end()
  const code = url.searchParams.get("code")
  if (!code) {
    res.end("No code in callback.")
    return
  }
  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT }),
  })
  const data = await tokenRes.json()
  if (data.refresh_token) {
    console.log("\nSPOTIFY_REFRESH_TOKEN=" + data.refresh_token + "\n")
    res.end("Done. Copy the refresh token from your terminal. You can close this tab.")
  } else {
    console.error(data)
    res.end("Something went wrong. Check the terminal.")
  }
  server.close()
})

server.listen(8888, "127.0.0.1", () => {
  console.log("Open this URL in your browser:\n\n" + authUrl + "\n")
})
