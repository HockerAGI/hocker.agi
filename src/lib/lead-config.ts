// The receiver is independent of Hocker Hub. Never expose its credentials to the client.
export function leadReceiver(): { url: string; token: string } | null {
  if(process.env.LEADS_CAPTURE_ENABLED!=="true")return null;
  const raw=process.env.LEADS_WEBHOOK_URL;
  const token=process.env.LEADS_WEBHOOK_TOKEN;
  if(!raw||!token)return null;
  try { const url=new URL(raw); if(url.protocol!=="https:"||url.username||url.password||url.hash)return null; return {url:url.href,token}; } catch { return null; }
}
