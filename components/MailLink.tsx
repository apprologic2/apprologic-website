import { mailAt } from "@/content/site";
import MailLinkClient from "./MailLinkClient";

/**
 * E-Mail-Link mit Schutz vor Adress-Sammlern. Zerlegt die Adresse schon beim
 * Bauen in Name und Domain, damit sie auch in den Daten, die Next.js ins HTML
 * schreibt, nirgends vollständig steht. Zusammengesetzt wird sie erst im
 * Browser (MailLinkClient).
 */
export default function MailLink({ email, className }: { email: string; className?: string }) {
  const [user, domain] = email.split("@");
  return <MailLinkClient user={user} domain={domain} at={mailAt} className={className} />;
}
