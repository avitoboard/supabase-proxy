Deno.serve((req: Request) => {
  const url = new URL(req.url);
  url.protocol = "https:";
  url.hostname = "soggclhghcamuipuykcp.supabase.co";
  url.port = "443";
  return fetch(new Request(url, req));
});
