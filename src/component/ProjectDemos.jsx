import { useState } from "react"
import { FiPlay, FiX } from "react-icons/fi"

import projectData from "../data/project_detials"

const FALLBACK_PROJECTS = projectData.slice(0, 3)

export default function ProjectDemos() {
    const demos = projectData.filter(project => project.screenRecording)
    const [activeIndex, setActiveIndex] = useState(null)
    const activeDemo = activeIndex === null ? null : demos[activeIndex]
    const hasVideos = demos.length > 0

    return (
        <>
        <div className="pinned board-demos" style={{ "--tilt": "2.5deg", "--pin-color": "#0ea5e9" }}>
            <span className="pin" />
            <div className="sheet demo-sheet">
                <div className="demo-heading">
                    <span className="demo-icon"><FiPlay size={13} /></span>
                    <h3>Project clips</h3>
                </div>

                <div className="demo-list">
                    {(hasVideos ? demos : FALLBACK_PROJECTS).map((project, index) => {
                        const label = project.projectName
                        const className = "demo-item"

                        if (hasVideos) {
                            return (
                                <button
                                    key={project.projectId}
                                    type="button"
                                    className={className}
                                    onClick={() => setActiveIndex(index)}
                                    aria-label={`Play ${label} screen recording`}
                                >
                                    <span className="demo-play"><FiPlay size={12} /></span>
                                    <span className="demo-name">{label}</span>
                                </button>
                            )
                        }

                        return (
                            <a key={project.projectId} className={className} href="#projects" aria-label={`Open ${label} in projects`}>
                                <span className="demo-play"><FiPlay size={12} /></span>
                                <span className="demo-name">{label}</span>
                            </a>
                        )
                    })}
                </div>

                <a className="demo-all" href="#projects">Open project folders</a>
            </div>
        </div>

        {activeDemo && (
            <div className="demo-modal" role="dialog" aria-modal="true" onClick={() => setActiveIndex(null)}>
                <div className="demo-modal-card" onClick={event => event.stopPropagation()}>
                    <button
                        type="button"
                        className="demo-modal-close"
                        aria-label="Close screen recording"
                        onClick={() => setActiveIndex(null)}
                    >
                        <FiX size={18} />
                    </button>
                    <video src={activeDemo.screenRecording} controls autoPlay playsInline />
                    <p>{activeDemo.projectName}</p>
                </div>
            </div>
        )}
        </>
    )
}
