import { useState } from "react"
import { GitHubCalendar } from "react-github-calendar"
import { FiCamera, FiExternalLink } from "react-icons/fi"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub, SiInstagram, SiX } from "react-icons/si"

import awards1 from "../assets/awards1.png"
import awards2 from "../assets/awards2.png"
import sarranSticker from "../assets/sarranSticker.png"
import ProjectDemos from "./ProjectDemos"

const GITHUB_USER = "sarran528"
const LANGUAGE_CARD_URL = `https://github-profile-summary-cards.vercel.app/api/cards/most-commit-language?username=${GITHUB_USER}&theme=nord_dark`
const AWARDS_DRIVE_URL = "https://drive.google.com/drive/folders/17vMoarr0b8B3VISXwrqlzlm07fcA-VL0?usp=sharing"
const YEAR = new Date().getFullYear()
const TODAY = new Date()
const THREE_MONTHS_AGO = new Date(TODAY)
THREE_MONTHS_AGO.setMonth(THREE_MONTHS_AGO.getMonth() - 3)

const keepRecentMonths = days => days.filter(day => {
    const date = new Date(`${day.date}T00:00:00`)
    return date >= THREE_MONTHS_AGO && date <= TODAY
})

const STACK_NOTES = [
    {
        title: "Languages & Frameworks",
        tone: "yellow",
        tilt: -3,
        pin: "#eab308",
        icons: "js,ts,java,html,css,react,nextjs,express,spring,tailwind,threejs,py",
        label: "JavaScript, TypeScript, Java, HTML, CSS, React, Next.js, Express, Spring, Tailwind, Three.js, Python",
    },
    {
        title: "Tools",
        tone: "blueprint",
        tilt: 3.2,
        pin: "#1d4ed8",
        icons: "nodejs,mongodb,postgres,mysql,firebase,git,github,docker,linux,postman,blender,vscode",
        label: "Node.js, MongoDB, Postgres, MySQL, Firebase, Git, GitHub, Docker, Linux, Postman, Blender, VS Code",
    },
]

const SNAPSHOTS = [
    { src: sarranSticker, caption: "Sarran M" },
]

const SOCIALS = [
    {
        label: "GitHub",
        handle: "github.com/sarran528",
        href: "https://github.com/sarran528",
        Icon: SiGithub,
        flag: "#bef264",
        border: "#3f6212",
        iconBg: "#18181b",
        iconColor: "#a3e635",
    },
    {
        label: "LinkedIn",
        handle: "linkedin.com/in/sarran-m",
        href: "https://linkedin.com/in/sarran-m",
        Icon: FaLinkedinIn,
        flag: "#bae6fd",
        border: "#0369a1",
        iconBg: "#0369a1",
        iconColor: "#ffffff",
    },
    {
        label: "Twitter / X",
        handle: "x.com/sarran_05",
        href: "https://x.com/sarran_05",
        Icon: SiX,
        flag: "#fef08a",
        border: "#b45309",
        iconBg: "#18181b",
        iconColor: "#ffffff",
    },
    {
        label: "Instagram",
        handle: "instagram.com/_.sarran05._",
        href: "https://instagram.com/_.sarran05._",
        Icon: SiInstagram,
        flag: "#fbcfe8",
        border: "#be185d",
        iconBg: "linear-gradient(135deg, #f59e0b, #db2777, #7c3aed)",
        iconColor: "#ffffff",
    },
]

function Pinned({ children, className = "", tilt = 0, pin }) {
    return (
        <div className={`pinned ${className}`} style={{ "--tilt": `${tilt}deg`, "--pin-color": pin }}>
            <span className="pin" />
            {children}
        </div>
    )
}

function GithubNote() {
    return (
        <Pinned className="board-github" tilt={-1} pin="#7e22ce">
            <div className="sheet github-sheet">
                <div className="github-status">
                    <span className="status-identity">
                        <span className="status-dot" />
                        Active
                    </span>
                    <span className="status-meta">Last 3 months · {YEAR}</span>
                </div>
                <div className="github-visuals">
                    <div className="calendar-panel">
                        <div className="gh-calendar">
                            <GitHubCalendar
                                username={GITHUB_USER}
                                year={YEAR}
                                colorScheme="light"
                                transformData={keepRecentMonths}
                                theme={{ light: ["#eef2ff", "#86efac", "#4ade80", "#22c55e", "#15803d"] }}
                                blockSize={16}
                                blockMargin={4}
                                blockRadius={2}
                                fontSize={11}
                                showWeekdayLabels={false}
                                labels={{ totalCount: "{{count}} contributions in the last 3 months" }}
                            />
                        </div>
                    </div>
                    <div className="language-panel">
                        <img src={LANGUAGE_CARD_URL} alt="Most committed languages" loading="lazy" />
                    </div>
                </div>
            </div>
        </Pinned>
    )
}

function StackNotes() {
    return (
        <div className="tools-column">
            <div className="sticky-grid">
                {STACK_NOTES.map(note => (
                    <Pinned
                        key={note.title}
                        className={`board-sticky note-${note.tone}`}
                        tilt={note.tilt}
                        pin={note.pin}
                    >
                        <div className="sticky-note">
                            <h3>{note.title}</h3>
                            <div className="skill-row" role="img" aria-label={`${note.title}: ${note.label}`}>
                                {note.icons.split(",").map(id => (
                                    <img
                                        key={id}
                                        src={`https://skillicons.dev/icons?i=${id}`}
                                        alt=""
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                        </div>
                    </Pinned>
                ))}
            </div>
        </div>
    )
}

function Polaroid() {
    const [photoIndex, setPhotoIndex] = useState(0)
    const snapshot = SNAPSHOTS[photoIndex]

    return (
        <Pinned className="board-polaroid" tilt={-2.5} pin="#7e22ce">
            <div className="polaroid-card">
                <button
                    type="button"
                    className="photo-frame"
                    onClick={() => setPhotoIndex(current => (current + 1) % SNAPSHOTS.length)}
                    title="Click to cycle snapshots"
                >
                    <img src={snapshot.src} alt="Meet Sarran" />
                    <span className="photo-counter">{photoIndex + 1} / {SNAPSHOTS.length}</span>
                    <span className="photo-next"><FiCamera size={12} /> Next photo</span>
                </button>
                <h3>Meet Sarran</h3>
                <p className="hand-caption">{snapshot.caption}</p>
                <a className="polaroid-btn" href="#contact">Contact me</a>
            </div>
        </Pinned>
    )
}

function Recognition() {
    const [open, setOpen] = useState(false)

    return (
        <div className="board-recognition">
            <button
                type="button"
                className="award-stack"
                aria-label="View recognition images"
                onClick={() => setOpen(true)}
            >
                <img className="award-photo award-photo-left" src={awards1} alt="Recognition certificate one" />
                <img className="award-photo award-photo-right" src={awards2} alt="Recognition certificate two" />
            </button>
            {open && (
                <div className="award-modal" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
                    <div className="award-modal-content" onClick={event => event.stopPropagation()}>
                        <header className="award-modal-header">
                            <div>
                                <span className="award-track-label">Track Record</span>
                                <h2>Milestones &amp; Recognition</h2>
                            </div>
                            <button
                                type="button"
                                className="award-modal-close"
                                aria-label="Close recognition images"
                                onClick={() => setOpen(false)}
                            >
                                &times;
                            </button>
                        </header>
                        <div className="award-timeline">
                            <article className="award-card">
                                <div className="award-card-image">
                                    <span className="award-card-badge">Where it started</span>
                                    <img src={awards2} alt="Chrysalis 2014 winner" />
                                </div>
                                <div className="award-card-info">
                                    <span className="award-year">2014</span>
                                    <h3>Chrysalis Day Winner</h3>
                                    <p>First-place winner — where my curiosity for building and problem-solving began.</p>
                                </div>
                            </article>
                            <article className="award-card">
                                <div className="award-card-image">
                                    <span className="award-card-badge award-card-badge-latest">Latest Win</span>
                                    <img src={awards1} alt="Naan Mudhalvan Mernathon 1st runner-up" />
                                </div>
                                <div className="award-card-info">
                                    <span className="award-year">Naan Mudhalvan · Mernathon</span>
                                    <h3>District-Level 1st Runner-Up</h3>
                                    <p>Secured 2nd place building a full-stack MERN solution under competitive sprint constraints.</p>
                                </div>
                            </article>
                        </div>
                        <div className="award-modal-footer">
                            <p></p>
                            <a className="award-drive-button" href={AWARDS_DRIVE_URL} target="_blank" rel="noreferrer">
                                Open Certificates (Drive) <FiExternalLink size={14} />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function SocialStickers() {
    return (
        <div className="social-stickers">
            {SOCIALS.map(({ label, href, Icon, iconBg, iconColor }) => (
                <a
                    key={label}
                    className="sticker-logo"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    title={label}
                    aria-label={label}
                    style={{ "--media-bg": iconBg, "--media-color": iconColor }}
                >
                    <Icon size={22} />
                </a>
            ))}
        </div>
    )
}

export default function About() {
    return (
        <section id="about">
            <div className="wood-frame">
                <div className="cork-surface">
                    <div className="board-items">
                        <Polaroid />
                        <GithubNote />
                        <StackNotes />
                        <ProjectDemos />
                        <Recognition />
                    </div>
                    <SocialStickers />
                </div>
            </div>
        </section>
    )
}
