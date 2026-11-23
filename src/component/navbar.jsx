import { useActiveSection } from "../hooks/useActiveSection"
import { useState } from "react"

import "../App.css"
import MeIcon from "../assets/MeIcon.png";
import SkillIcon from "../assets/SkillIcon.png";
import WorkIcon from "../assets/WorkIcon.png";
import ProjectIcon from "../assets/FolderIcon.png";
import ContactIcon from "../assets/MailIcon.png";


const sections = [
    {name:"hero",imgUrl:MeIcon},
    {name:"about",imgUrl:SkillIcon},
    {name:"work",imgUrl:WorkIcon},
    {name:"projects",imgUrl:ProjectIcon},
    {name:"contact",imgUrl:ContactIcon}
]

const sectionIds = sections.map((s) => s.name);

export default function Navbar() {
  const activeId = useActiveSection(sectionIds);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <nav className="navbar" onMouseLeave={() => setHoveredId(null)}>
      <ul>
        {sections.map((section) => (
            <li
            key={section.name}
            className={section.name === activeId ? "active" : ""}
            onMouseEnter={() => setHoveredId(section.name)}
            onFocus={() => setHoveredId(section.name)}
            onBlur={() => setHoveredId(null)}
            >
            <a href={`#${section.name}`} aria-label={section.name}>
              <img src={section.imgUrl} alt="" />
            </a>
          </li>
        ))}
      </ul>

      <span className="navbar-label">{hoveredId || activeId}</span>
    </nav>
  );
}
