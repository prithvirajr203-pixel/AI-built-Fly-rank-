import { Mail, FileDown, CalendarDays } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { LINKS } from "../data/constants";

const CONTACT_LINKS = [
  { label: "LinkedIn", href: LINKS.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: LINKS.github, icon: GithubIcon },
  { label: "Email", href: `mailto:${LINKS.email}`, icon: Mail },
  { label: "Download CV", href: LINKS.cv, icon: FileDown },
  { label: "Book a Call", href: LINKS.booking, icon: CalendarDays },
];

export default function Contact() {
  return (
    <section id="contact" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let's build something that acts, not just answers."
          description="Open to AI/ML and Data Science internships and entry-level roles, based in Chennai or Bengaluru."
        />

        <div className="flex flex-wrap items-center justify-center gap-3">
          {CONTACT_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-hairline-bright bg-panel px-4 py-2.5 text-sm text-ink transition-colors hover:border-cyan/50"
            >
              <Icon className="h-4 w-4 text-ink-faint" /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
