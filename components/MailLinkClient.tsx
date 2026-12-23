"use client";

import { useEffect, useState } from "react";

/**
 * Browser-Teil von MailLink: Im statischen HTML steht nur die verschleierte
 * Form (z. B. "info [at] apprologic.de") ohne Link. Erst nach dem Laden setzt
 * der Browser Adresse und mailto-Link zusammen. Crawler ohne JavaScript finden
 * so keine Adresse.
 */
export default function MailLinkClient({ user, domain, at, className }: { user: string; domain: string; at: string; className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  if (!ready) return <a className={className}>{user}{at}{domain}</a>;
  const address = [user, domain].join("@");
  return <a className={className} href={`mailto:${address}`}>{address}</a>;
}
