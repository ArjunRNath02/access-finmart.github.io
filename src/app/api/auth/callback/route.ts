import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function page(status: "success" | "error", payload: object) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  // Escape "<" so the JSON can never break out of the <script> tag.
  const safe = JSON.stringify(message).replace(/</g, "\\u003c");
  const html = `<!doctype html><html><body><script>
(function () {
  var message = ${safe};
  function receive(e) {
    if (e.origin !== window.location.origin) return;
    window.opener.postMessage(message, e.origin);
    window.removeEventListener("message", receive, false);
  }
  window.addEventListener("message", receive, false);
  window.opener.postMessage("authorizing:github", window.location.origin);
})();
</script><p>Signing you in…</p></body></html>`;
  const res = new NextResponse(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
  res.cookies.delete({ name: "cms_oauth_state", path: "/api/auth" });
  return res;
}

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const savedState = req.cookies.get("cms_oauth_state")?.value;

  if (!code || !state || !savedState || state !== savedState) {
    return page("error", { message: "Invalid login attempt. Please try again." });
  }

  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });
  const data = await tokenRes.json();

  if (!data.access_token) {
    return page("error", { message: data.error_description ?? "GitHub login failed." });
  }
  return page("success", { token: data.access_token, provider: "github" });
}
