import { Github, Linkedin } from "lucide-react"
import { site } from "@/lib/data"

const links = [
  { label: "GitHub", href: site.links.github, Icon: Github },
  { label: "LinkedIn", href: site.links.linkedin, Icon: Linkedin },
]

export default function Footer() {
  return (
    <footer className="mt-24 flex flex-col gap-3 border-t border-line py-8 text-sm text-muted sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-6">
      <div className="flex gap-4">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="transition-colors hover:text-accent"
          >
            <Icon size={18} strokeWidth={1.75} />
          </a>
        ))}
      </div>
      <span className="sm:text-center">&copy; {new Date().getFullYear()} Qetsia Nkulu. All rights reserved.</span>
      <span className="sm:text-right">updated {process.env.LAST_UPDATED}</span>
    </footer>
  )
}
