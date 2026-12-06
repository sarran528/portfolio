import { useState, useEffect } from "react"
import { ActivityCalendar } from "react-activity-calendar"
import { FiExternalLink } from "react-icons/fi"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub, SiInstagram, SiX } from "react-icons/si"

import awards1 from "../assets/awards1.png"
import awards2 from "../assets/awards2.png"
import profile1 from "../assets/profile/Gemini_Generated_Image_2cxjqy2cxjqy2cxj.png"
import profile2 from "../assets/profile/Gemini_Generated_Image_5d0gez5d0gez5d0g.png"
import profile3 from "../assets/profile/Gemini_Generated_Image_7eq0kk7eq0kk7eq0.png"
import profile4 from "../assets/profile/Gemini_Generated_Image_9p3p7q9p3p7q9p3p.png"
import ProjectDemos from "./ProjectDemos"

const GITHUB_USER = "sarran528"
const AWARDS_DRIVE_URL = "https://drive.google.com/drive/folders/17vMoarr0b8B3VISXwrqlzlm07fcA-VL0?usp=sharing"
const CURRENT_YEAR = 2026
const GH_YEARS = [CURRENT_YEAR, CURRENT_YEAR - 1]
const DEFAULT_YEAR = CURRENT_YEAR - 1
const GH_THEME = { dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"] }
const GH_MARGIN = 3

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

const PROFILE_STICKERS = [profile1, profile2, profile3, profile4]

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
            {pin && <span className="pin" />}
            {children}
        </div>
    )
}

function GithubNote() {
    const [selectedYear, setSelectedYear] = useState(DEFAULT_YEAR)
    const [result, setResult] = useState(null)
    const range = selectedYear === CURRENT_YEAR ? "last" : selectedYear
    const current = result?.range === range ? result : null

    useEffect(() => {
        const controller = new AbortController()
        fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=${range}`, {
            signal: controller.signal,
        })
            .then(async response => {
                if (!response.ok) {
                    throw new Error(`GitHub contribution request failed (${response.status})`)
                }
                const data = await response.json()
                if (!Array.isArray(data.contributions)) {
                    throw new Error("GitHub contribution data was not returned")
                }
                const total = data.contributions.reduce((sum, day) => {
                    if (typeof day.count !== "number" || !Number.isFinite(day.count) || day.count < 0) {
                        throw new Error("GitHub contribution data contained an invalid count")
                    }
                    return sum + day.count
                }, 0)
                setResult({ range, data: data.contributions, total })
            })
            .catch(error => {
                if (error.name !== "AbortError") {
                    console.error("Failed to load GitHub contributions:", error)
                    setResult({ range, error: true })
                }
            })
        return () => controller.abort()
    }, [range])

    return (
        <Pinned className="board-github" tilt={-1} pin="#84cc16">
            <div className="sheet github-sheet">
                <div className="github-body">
                    <div className="github-main">
                        <div className="github-head">
                            <h3 className="github-head-title">
                                {current?.error
                                    ? "Contributions unavailable"
                                    : !current
                                        ? "Loading contributions…"
                                        : `${current.total.toLocaleString()} contributions ${range === "last" ? "in the last year" : `in ${selectedYear}`}`}
                            </h3>
                            <span className="github-settings" aria-hidden="true">Contribution settings ▾</span>
                        </div>
                        <div className="github-calendar-wrap">
                            {current?.error ? (
                                <span role="alert">Could not load GitHub activity.</span>
                            ) : current?.data ? (
                                current.data.length > 0 ? (
                                    <ActivityCalendar
                                        data={current.data}
                                        colorScheme="dark"
                                        theme={GH_THEME}
                                        showTotalCount={false}
                                        showColorLegend={false}
                                        blockSize={14}
                                        blockMargin={GH_MARGIN}
                                        blockRadius={2}
                                        fontSize={12}
                                        showWeekdayLabels
                                        style={{ color: "#8b949e" }}
                                    />
                                ) : (
                                    <span>No GitHub activity for this range.</span>
                                )
                            ) : (
                                <span role="status">Loading calendar…</span>
                            )}
                        </div>
                        <div className="github-footer">
                            <a
                                className="github-learn"
                                href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/viewing-contributions-on-your-profile"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Learn how we count contributions
                            </a>
                            <span className="github-legend">
                                Less
                                <span className="github-legend-boxes"><i /><i /><i /><i /><i /></span>
                                More
                            </span>
                        </div>
                    </div>
                    <div className="github-years" role="group" aria-label="Select year">
                        {GH_YEARS.map(year => (
                            <button
                                key={year}
                                type="button"
                                aria-pressed={selectedYear === year}
                                className={`github-year-pill${selectedYear === year ? " is-active" : ""}`}
                                onClick={() => setSelectedYear(year)}
                            >
                                {year}
                            </button>
                        ))}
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
    const [open, setOpen] = useState(false)

    useEffect(() => {
        if (!open) return
        const closeOnEscape = event => {
            if (event.key === "Escape") setOpen(false)
        }
        window.addEventListener("keydown", closeOnEscape)
        return () => window.removeEventListener("keydown", closeOnEscape)
    }, [open])

    return (
        <>
            <Pinned className="board-polaroid" tilt={-2.5}>
                <button
                    type="button"
                    className="profile-collage"
                    aria-label="View my two-year journey from enthusiast to developer"
                    aria-haspopup="dialog"
                    onClick={() => setOpen(true)}
                >
                    {PROFILE_STICKERS.map((sticker, index) => (
                        <img
                            key={sticker}
                            className={`profile-sticker ps-${index + 1}`}
                            src={sticker}
                            alt=""
                        />
                    ))}
                </button>
            </Pinned>
            {open && (
                <div className="award-modal journey-modal" role="dialog" aria-modal="true" aria-labelledby="journey-title" onClick={() => setOpen(false)}>
                    <div className="award-modal-content journey-modal-content" onClick={event => event.stopPropagation()}>
                        <header className="award-modal-header">
                            <div>
                                <span className="award-track-label">A little about me</span>
                                <h2 id="journey-title">Sarran</h2>
                                <p className="journey-role">
                                    Software Engineer <span aria-hidden="true">|</span> Creative Developer
                                </p>
                            </div>
                            <button
                                type="button"
                                className="award-modal-close"
                                aria-label="Close journey timeline"
                                onClick={() => setOpen(false)}
                            >
                                &times;
                            </button>
                        </header>
                        <p className="journey-intro">
                            I approach problems like an engineer and experiences like an artist. I build software with a focus on logic, architecture and functionality, while my background in animation and visual design brings an added creative perspective to the way I develop products.
                        </p>
                        <p className="journey-span">A two-year journey from enthusiast to developer.</p>
                        <ol className="journey-timeline" aria-label="Two-year developer journey">
                            <li className="journey-milestone">
                                <span className="journey-period">01</span>
                                <div className="journey-stage">
                                    <h3>Frontend Development</h3>
                                    <div className="journey-skills">
                                        <span>JavaScript</span>
                                        <span>React</span>
                                        <span>UI development</span>
                                    </div>
                                </div>
                            </li>
                            <li className="journey-milestone">
                                <span className="journey-period">02</span>
                                <div className="journey-stage">
                                    <h3>3D Web Experiences</h3>
                                    <div className="journey-skills">
                                        <span>Three.js</span>
                                        <span>React Three Fiber</span>
                                        <span>Blender</span>
                                    </div>
                                </div>
                            </li>
                            <li className="journey-milestone">
                                <span className="journey-period">03</span>
                                <div className="journey-stage">
                                    <h3>Backend Engineering</h3>
                                    <div className="journey-skills">
                                        <span>Java</span>
                                        <span>Spring Boot</span>
                                        <span>Node.js</span>
                                        <span>Databases</span>
                                    </div>
                                </div>
                            </li>
                            <li className="journey-milestone">
                                <span className="journey-period">04</span>
                                <div className="journey-stage">
                                    <h3>TypeScript &amp; Modern Web</h3>
                                    <div className="journey-skills">
                                        <span>TypeScript</span>
                                        <span>Next.js</span>
                                        <span>Full-stack development</span>
                                    </div>
                                </div>
                            </li>
                        </ol>
                    </div>
                </div>
            )}
        </>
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
