import { useEffect, useState } from "react"
import sarranLogo from "../assets/logo/sarranLogo.png"

const MEDIA_EVENTS = ["load", "loadedmetadata", "error"]
const MIN_LOADING_TIME = 3000

function isReady(media) {
    if (media instanceof HTMLImageElement) return media.complete
    return media.readyState >= HTMLMediaElement.HAVE_METADATA || media.error !== null
}

export default function MediaLoadingScreen() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let minimumTimeElapsed = false
        let mediaReady = false

        const media = Array.from(
            document.querySelectorAll(".main-container img, .main-container video")
        ).filter(element => {
            if (element instanceof HTMLImageElement) return element.loading !== "lazy"
            return element.preload !== "none"
        })

        const pending = new Set(media.filter(element => !isReady(element)))

        const checkReady = () => {
            mediaReady = document.readyState === "complete" && pending.size === 0

            if (minimumTimeElapsed && mediaReady) {
                setLoading(false)
            }
        }

        const finishMedia = event => {
            pending.delete(event.currentTarget)
            checkReady()
        }

        media.forEach(element => {
            MEDIA_EVENTS.forEach(eventName => {
                element.addEventListener(eventName, finishMedia)
            })
        })

        window.addEventListener("load", checkReady)

        const minimumTimer = window.setTimeout(() => {
            minimumTimeElapsed = true
            checkReady()
        }, MIN_LOADING_TIME)

        const fallbackTimer = window.setTimeout(() => {
            setLoading(false)
        }, 15000)

        checkReady()

        return () => {
            media.forEach(element => {
                MEDIA_EVENTS.forEach(eventName => {
                    element.removeEventListener(eventName, finishMedia)
                })
            })

            window.removeEventListener("load", checkReady)
            window.clearTimeout(minimumTimer)
            window.clearTimeout(fallbackTimer)
        }
    }, [])

    if (!loading) return null

    return (
        <div className="app-loading-screen" role="status" aria-label="Loading images and videos">
            <div className="app-loading-content">
                <div className="app-loading-mark">
                    <img src={sarranLogo} alt="" aria-hidden="true" />
                </div>
                <span>Loading assets...</span>
            </div>
        </div>
    )
}