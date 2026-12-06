export default function ProjectDemos() {
    return (
        <div className="pinned board-demos" style={{ "--tilt": "2.5deg", "--pin-color": "#0ea5e9" }}>
            <span className="pin" />
            <div className="sheet demo-sheet">
                <video
                    className="demo-inline-video"
                    src="https://res.cloudinary.com/ddpcrcebz/video/upload/v1796126428/projects.mp4"
                    controls
                    playsInline
                    preload="metadata"
                />
                <p className="demo-caption">Press play to watch this demo</p>
            </div>
        </div>
    )
}
