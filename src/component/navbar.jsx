import { useActiveSection } from "../hooks/useActiveSection"
import { UserRound, Sparkles, Briefcase, FolderClosed, Mail } from "lucide-react"

import "../App.css"

const sections = [
    { name: "hero", label: "Home", Icon: UserRound },
    { name: "about", label: "About", Icon: Sparkles },
    { name: "work", label: "Work", Icon: Briefcase },
    { name: "projects", label: "Projects", Icon: FolderClosed },
    { name: "contact", label: "Contact", Icon: Mail },
]

const sectionIds = sections.map((s) => s.name);

export default function Navbar() {
  const activeId = useActiveSection(sectionIds);

  return (
    <nav className="navbar">
      <ul>
        {sections.map(({ name, label, Icon }) => (
          <li key={name} className={name === activeId ? "active" : ""}>
            <a href={`#${name}`} aria-label={label}>
              <Icon className="nav-icon" size={20} strokeWidth={2} aria-hidden="true" />
              <span className="nav-label">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
