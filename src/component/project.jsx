import { useState } from "react"
import { clsx } from "clsx"
import { ChevronLeft, ChevronRight, Globe } from "lucide-react"
import GitHubIcon from "../assets/github.png"

import projectData from "../data/project_detials"

const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1793651325466-f2d5d0c2f248?q=80&w=630&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]

function formatDate(value) {
    if (!value) return ""
    const [year, month] = value.split("-")
    const label = MONTHS[Number(month) - 1]
    return label ? `${label} ${year}` : year
}

// carousel slides: the live website first (when the project is live), then the
// screenshots, then an optional screen recording
function buildMedia(project) {
    const media = []

    if (project.isLive && project.liveLink) {
        media.push({ type: "website", src: project.liveLink })
    }

    const shots = project.screenshots?.length ? project.screenshots : [FALLBACK_IMG]
    shots.forEach(src => media.push({ type: "image", src }))

    if (project.screenRecording) {
        media.push({ type: "video", src: project.screenRecording })
    }

    return media
}

export default function Project() {
    const [selectedId, setSelectedId] = useState(projectData[0].projectId)
    const [mediaIndex, setMediaIndex] = useState(0)
    const [view, setView] = useState("list")

    const openProject = projectData.find(p => p.projectId === selectedId) ?? projectData[0]
    const media = buildMedia(openProject)
    const current = media[Math.min(mediaIndex, media.length - 1)]

    // select a folder and reset the carousel to its first slide
    function openFolder(id) {
        setSelectedId(id)
        setMediaIndex(0)
    }

    const step = delta => setMediaIndex(i => (i + delta + media.length) % media.length)

    return (
        <>
            <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
                <defs>
                    <clipPath id="folder-back-clip" clipPathUnits="objectBoundingBox">
                        <path d="M 0.06 0.074 Q 0.06 0 0.116 0 H 0.352 Q 0.4 0 0.432 0.053 L 0.464 0.106 Q 0.488 0.149 0.536 0.149 H 0.884 Q 0.94 0.149 0.94 0.223 L 0.972 0.92 Q 0.968 1 0.9 1 H 0.1 Q 0.032 1 0.028 0.92 L 0.06 0.074 Z" />
                    </clipPath>

                    <clipPath id="folder-front-clip" clipPathUnits="objectBoundingBox">
                        <path d="M 0.05 0.33 H 0.95 Q 0.995 0.33 0.993 0.40 L 0.972 0.92 Q 0.968 1 0.9 1 H 0.1 Q 0.032 1 0.028 0.92 L 0.007 0.40 Q 0.005 0.33 0.05 0.33 Z" />
                    </clipPath>
                </defs>
            </svg>

            <section id="projects">
                <div className="project-container">
                    <div className="project-layout">
                        <div className="folder-panel">
                            <div className="folder-titlebar">
                                <span className="folder-path">projects</span>
                                <div className="view-toggle">
                                    <button
                                        type="button"
                                        className={clsx("view-btn", { active: view === "grid" })}
                                        onClick={() => setView("grid")}
                                        aria-label="Grid view"
                                        aria-pressed={view === "grid"}
                                    >
                                        <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                            <rect x="1" y="1" width="6" height="6" rx="1" />
                                            <rect x="9" y="1" width="6" height="6" rx="1" />
                                            <rect x="1" y="9" width="6" height="6" rx="1" />
                                            <rect x="9" y="9" width="6" height="6" rx="1" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        className={clsx("view-btn", { active: view === "list" })}
                                        onClick={() => setView("list")}
                                        aria-label="List view"
                                        aria-pressed={view === "list"}
                                    >
                                        <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                            <rect x="1" y="2" width="14" height="2" rx="1" />
                                            <rect x="1" y="7" width="14" height="2" rx="1" />
                                            <rect x="1" y="12" width="14" height="2" rx="1" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className={clsx("folder-grid", view)}>
                                {projectData.map(project => (
                                    <button
                                        key={project.projectId}
                                        type="button"
                                        className={clsx("folder", { "folder-active": project.projectId === selectedId })}
                                        onClick={() => openFolder(project.projectId)}
                                        aria-pressed={project.projectId === selectedId}
                                    >
                                        <span className="folder-shape">
                                            <span className="folder-back" />
                                            <span className="pro-file pro-file-1 card-blue-1" />
                                            <span className="pro-file pro-file-2 card-blue-2" />
                                            <span className="pro-file pro-file-3 card-blue-3" />
                                            <span className="folder-top" />
                                        </span>
                                        <span className="folder-info">
                                            <span className="folder-name">{project.projectName}</span>
                                            <span className="folder-date">{formatDate(project.dateStarted)}</span>
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="detail-card" key={openProject.projectId}>
                            <div className="card-img-con">
                                {current.type === "website" ? (
                                    <iframe
                                        className="card-media-frame"
                                        src={current.src}
                                        title={`${openProject.projectName} live website`}
                                        loading="lazy"
                                    />
                                ) : current.type === "video" ? (
                                    <video className="card-media-video" src={current.src} controls playsInline />
                                ) : (
                                    <img
                                        className="card-media-img"
                                        src={current.src}
                                        alt={`${openProject.projectName} preview`}
                                    />
                                )}

                                {media.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            className="card-media-arrow card-media-prev"
                                            onClick={() => step(-1)}
                                            aria-label="Previous slide"
                                        >
                                            <ChevronLeft size={18} />
                                        </button>
                                        <button
                                            type="button"
                                            className="card-media-arrow card-media-next"
                                            onClick={() => step(1)}
                                            aria-label="Next slide"
                                        >
                                            <ChevronRight size={18} />
                                        </button>

                                        <div className="card-media-dots">
                                            {media.map((item, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    className={clsx("card-media-dot", { active: i === mediaIndex })}
                                                    onClick={() => setMediaIndex(i)}
                                                    aria-label={`Show slide ${i + 1}`}
                                                    aria-pressed={i === mediaIndex}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="pro-header">
                                <h1 className="pro-title">{openProject.projectName}</h1>
                                <p className="pro-date">{formatDate(openProject.dateStarted)}</p>
                            </div>

                            <div className="techstack">
                                {openProject.techStack.map(tech => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <p className="pro-desc">{openProject.description}</p>

                            <div className="pro-actions">
                                {openProject.isLive && openProject.liveLink && (
                                    <a
                                        className="btn btn-primary"
                                        href={openProject.liveLink}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <Globe size={16} />
                                        Live demo
                                    </a>
                                )}

                                {openProject.githubLink && (
                                    <a
                                        className="btn btn-outline"
                                        href={openProject.githubLink}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <img src={GitHubIcon} className="btn-gh" alt="" />
                                        Source
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
