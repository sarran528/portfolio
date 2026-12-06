import { useEffect, useRef, useState } from "react"
import Matter from "matter-js"
import { ArrowLeft, ArrowRight } from "lucide-react"
import workDetails from "../data/work_details"
import EmployeeIDCard from "./EmployeeIDCard"
import MeIcon from "../assets/MeIcon.png"

// the card holder — same person on every badge, only the company changes
const OWNER = { name: "Sarran M.", photo: MeIcon }

// "November 2025" -> "Nov 2025"
const shortDate = value => {
    if (!value) return ""
    const [month, year] = value.split(" ")
    return `${month ? month.slice(0, 3) : ""} ${year || ""}`.trim()
}

// the month+year span a role covers, e.g. "Nov 2025 – Jul 2026"
const workPeriod = work => {
    const end = work.is_currently_working ? "Present" : shortDate(work.end_date)
    return `${shortDate(work.start_date)} – ${end}`
}

// ---- Physics tuning: change these to adjust the feel ----------------------
const PHYSICS = {
    SEG: 6,                 // lanyard segments (fewer = stiffer strap)
    SEG_LEN: 30,            // length of each segment in px (total ~180px)
    OV: 2,                  // overlap between ring / connector / card
    ROPE_MASS: 1.5,         // strap segment mass
    HARDWARE_MASS: 2,       // ring + connector mass
    CARD_MASS: 6,           // card mass (heavier = more pendulum-like)
    ROPE_AIR: 0.05,         // strap damping (higher = calmer)
    CARD_AIR: 0.04,         // card damping, also damps spin
    BEND_STIFFNESS: 0.08,   // how much the strap resists folding (0 = cloth, 0.2 = rod)
    DRAG_STIFFNESS: 0.12,   // how tightly the card follows the mouse (lower = lazier)
    DRAG_DAMPING: 0.15,     // smooths the drag
    MAX_SPEED: 22,          // clamp so a fast flick can't whip the strap
    MAX_SPIN: 0.18,         // clamp card spin speed (rad/frame)
    GRAVITY: 1.1,
}

const CARD_CATEGORY = 0x0002 // only the card can be grabbed by the mouse

// the asterisk printed on the strap
function StrapStar() {
    return (
        <g className="strap-star">
            <rect x="-2.5" y="-8" width="5" height="16" rx="2" />
            <rect x="-2.5" y="-8" width="5" height="16" rx="2" transform="rotate(60)" />
            <rect x="-2.5" y="-8" width="5" height="16" rx="2" transform="rotate(120)" />
        </g>
    )
}

export default function Work() {
    const sectionRef = useRef(null)
    const scenesRef = useRef([])
    const prevIdRef = useRef(workDetails[0].id)
    const swingDirRef = useRef(1)
    const [selectedId, setSelectedId] = useState(workDetails[0].id)

    const selectedWork = workDetails.find(work => work.id === selectedId) ?? workDetails[0]

    // step through companies without wrapping — stops at the first and last
    const index = workDetails.findIndex(work => work.id === selectedId)
    const canPrev = index > 0
    const canNext = index < workDetails.length - 1
    const go = step => {
        const next = index + step
        if (next < 0 || next >= workDetails.length) return
        setSelectedId(workDetails[next].id)
    }

    useEffect(() => {
        const { Engine, Bodies, Body, Constraint, Composite, Mouse, MouseConstraint } = Matter
        const section = sectionRef.current
        if (!section) return

        let scenes = []
        let frame = null
        let resizeTimer = null
        let signature = ""

        const getSignature = () =>
            Array.from(section.querySelectorAll(".card-container"))
                .map(container => {
                    const card = container.querySelector(".id-card")
                    return `${container.clientWidth}x${container.clientHeight}:${card.offsetWidth}x${card.offsetHeight}`
                })
                .join("|")

        const destroy = () => {
            if (frame) {
                cancelAnimationFrame(frame)
                frame = null
            }
            scenes.forEach(scene => {
                const el = scene.mouse.element
                el.removeEventListener("mousemove", scene.mouse.mousemove)
                el.removeEventListener("mousedown", scene.mouse.mousedown)
                el.removeEventListener("mouseup", scene.mouse.mouseup)
                el.removeEventListener("wheel", scene.mouse.mousewheel)
                el.removeEventListener("touchmove", scene.mouse.mousemove)
                el.removeEventListener("touchstart", scene.mouse.mousedown)
                el.removeEventListener("touchend", scene.mouse.mouseup)
                scene.container.removeEventListener("mouseleave", scene.release)
                Composite.clear(scene.engine.world)
                Engine.clear(scene.engine)
            })
            scenes = []
            scenesRef.current = []
        }

        const build = () => {
            destroy()
            signature = getSignature()

            scenes = Array.from(section.querySelectorAll(".card-container")).map(container => {
                const line = container.querySelector(".lanyard polyline")
                const ringEl = container.querySelector(".ring")
                const connEl = container.querySelector(".connector")
                const cardEl = container.querySelector(".id-card")

                const ringW = ringEl.offsetWidth, ringH = ringEl.offsetHeight
                const connW = connEl.offsetWidth, connH = connEl.offsetHeight
                const cardW = cardEl.offsetWidth, cardH = cardEl.offsetHeight

                const engine = Engine.create({
                    constraintIterations: 30,
                    positionIterations: 20,
                    velocityIterations: 10,
                })
                engine.gravity.y = PHYSICS.GRAVITY

                const { SEG, SEG_LEN, OV } = PHYSICS
                const ropeLen = SEG * SEG_LEN
                const ax = container.clientWidth / 2
                // center the card vertically; the lanyard anchor sits above the
                // container top, so its end is clipped and never seen
                const cardTopY = container.clientHeight / 2 - cardH / 2
                const ay = cardTopY - (ropeLen + ringH - OV + connH - OV)

                const noCollide = { group: -1 }
                const ropeOpts = { collisionFilter: noCollide, frictionAir: PHYSICS.ROPE_AIR }
                const cardOpts = {
                    collisionFilter: { group: -1, category: CARD_CATEGORY },
                    frictionAir: PHYSICS.CARD_AIR,
                }

                // strap
                const rope = []
                for (let i = 0; i < SEG; i++) {
                    rope.push(Bodies.circle(ax, ay + SEG_LEN * (i + 1), 3, ropeOpts))
                }

                const ring = Bodies.rectangle(ax, ay + ropeLen + ringH / 2, ringW, ringH, ropeOpts)
                const connector = Bodies.rectangle(
                    ax, ay + ropeLen + ringH - OV + connH / 2, connW, connH, ropeOpts)
                const card = Bodies.rectangle(
                    ax, ay + ropeLen + ringH - OV + connH - OV + cardH / 2, cardW, cardH, cardOpts)

                rope.forEach(b => Body.setMass(b, PHYSICS.ROPE_MASS))
                Body.setMass(ring, PHYSICS.HARDWARE_MASS)
                Body.setMass(connector, PHYSICS.HARDWARE_MASS)
                Body.setMass(card, PHYSICS.CARD_MASS)

                const pin = p => Constraint.create({ stiffness: 1, length: 0, render: { visible: false }, ...p })

                const constraints = [
                    // strap chain
                    Constraint.create({ pointA: { x: ax, y: ay }, bodyB: rope[0], length: SEG_LEN, stiffness: 1 }),
                    ...rope.slice(1).map((b, i) =>
                        Constraint.create({ bodyA: rope[i], bodyB: b, length: SEG_LEN, stiffness: 1 })),

                    // bend resistance: soft links between every second segment
                    // keep the strap fairly straight, like real woven fabric
                    ...rope.slice(2).map((b, i) =>
                        Constraint.create({
                            bodyA: rope[i],
                            bodyB: b,
                            length: SEG_LEN * 2,
                            stiffness: PHYSICS.BEND_STIFFNESS,
                            damping: 0.1,
                        })),

                    // strap -> ring -> connector -> card
                    pin({ bodyA: rope[SEG - 1], bodyB: ring, pointB: { x: 0, y: -ringH / 2 } }),
                    pin({ bodyA: ring, pointA: { x: 0, y: ringH / 2 - OV }, bodyB: connector, pointB: { x: 0, y: -connH / 2 } }),
                    pin({ bodyA: connector, pointA: { x: 0, y: connH / 2 - OV }, bodyB: card, pointB: { x: 0, y: -cardH / 2 } }),
                ]

                // one engine + mouse per card so their local worlds never overlap
                const mouse = Mouse.create(container)
                // keep the page scrollable: don't hijack the wheel or touch gestures
                container.removeEventListener("wheel", mouse.mousewheel)
                container.removeEventListener("touchmove", mouse.mousemove)
                container.removeEventListener("touchstart", mouse.mousedown)
                container.removeEventListener("touchend", mouse.mouseup)

                const drag = MouseConstraint.create(engine, {
                    mouse,
                    // only the card can be picked up, not the strap or hardware
                    collisionFilter: { mask: CARD_CATEGORY },
                    constraint: {
                        stiffness: PHYSICS.DRAG_STIFFNESS,
                        damping: PHYSICS.DRAG_DAMPING,
                        render: { visible: false },
                    },
                })

                // if the pointer leaves the container mid-drag, mouseup is never
                // received, so release the card manually
                const release = () => { mouse.button = -1 }
                container.addEventListener("mouseleave", release)

                Composite.add(engine.world, [...rope, ring, connector, card, ...constraints, drag])

                // tiny initial sway so the card feels alive on load
                Body.setVelocity(card, { x: 1.5, y: 0 })

                return {
                    line, rope, ring, connector, card, ringEl, connEl, cardEl, ax, ay, engine, mouse, drag,
                    container, release,
                    stars: Array.from(container.querySelectorAll(".strap-star")),
                    sizes: [[ringW, ringH], [connW, connH], [cardW, cardH]],
                }
            })
            scenesRef.current = scenes

            runLoop()
        }

        const place = (el, body, w, h) => {
            el.style.transform =
                `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`
        }

        const clampBody = body => {
            const v = body.velocity
            const speed = Math.hypot(v.x, v.y)
            if (speed > PHYSICS.MAX_SPEED) {
                const k = PHYSICS.MAX_SPEED / speed
                Body.setVelocity(body, { x: v.x * k, y: v.y * k })
            }
            const w = body.angularVelocity
            if (Math.abs(w) > PHYSICS.MAX_SPIN) {
                Body.setAngularVelocity(body, Math.sign(w) * PHYSICS.MAX_SPIN)
            }
        }

        const runLoop = () => {
            const loop = () => {
                scenes.forEach(scene => {
                    // stop fast flicks from whipping the whole strap
                    clampBody(scene.card)
                    clampBody(scene.connector)
                    clampBody(scene.ring)
                    scene.rope.forEach(clampBody)

                    Engine.update(scene.engine, 1000 / 60)

                    place(scene.ringEl, scene.ring, ...scene.sizes[0])
                    place(scene.connEl, scene.connector, ...scene.sizes[1])
                    place(scene.cardEl, scene.card, ...scene.sizes[2])
                    const pts = [{ x: scene.ax, y: scene.ay }, ...scene.rope.map(b => b.position)]
                    scene.line.setAttribute("points", pts.map(p => `${p.x},${p.y}`).join(" "))

                    // stick each star to a strap segment so it swings with the strap
                    const starAt = [2, 4]
                    scene.stars.forEach((star, i) => {
                        const k = starAt[i]
                        const before = scene.rope[k - 1].position
                        const here = scene.rope[k].position
                        const after = scene.rope[k + 1].position
                        const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI
                        star.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${angle - 90})`)
                    })
                })
                frame = requestAnimationFrame(loop)
            }
            loop()
        }

        const handleResize = () => {
            clearTimeout(resizeTimer)
            resizeTimer = setTimeout(() => {
                if (getSignature() !== signature) build()
            }, 150)
        }

        build()
        window.addEventListener("resize", handleResize)

        return () => {
            window.removeEventListener("resize", handleResize)
            clearTimeout(resizeTimer)
            destroy()
        }
    }, [])

    // re-swing the card whenever the selected company changes
    useEffect(() => {
        if (prevIdRef.current === selectedId) return
        prevIdRef.current = selectedId

        swingDirRef.current *= -1
        const vx = 14 * swingDirRef.current
        scenesRef.current.forEach(scene => {
            Matter.Body.setVelocity(scene.card, { x: vx, y: -2 })
            Matter.Body.setAngularVelocity(scene.card, 0.06 * swingDirRef.current)
        })
    }, [selectedId])


    return (
        <section id="work" ref={sectionRef}>
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
                <defs>
                    <linearGradient id="strapStar" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f4ff9e" />
                        <stop offset="50%" stopColor="#cdf23f" />
                        <stop offset="100%" stopColor="#8ed400" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="works-container">
                <div className="work">
                    <div className="work-left">
                        <div className="work-nav">
                            <button
                                type="button"
                                className="work-arrow"
                                onClick={() => go(-1)}
                                disabled={!canPrev}
                                aria-label="Previous company"
                            >
                                <ArrowLeft size={18} />
                            </button>
                            <div className="work-nav-label">
                                <span className="work-nav-name">{selectedWork.company_name}</span>
                                <span className="work-nav-year">{workPeriod(selectedWork)}</span>
                            </div>
                            <button
                                type="button"
                                className="work-arrow"
                                onClick={() => go(1)}
                                disabled={!canNext}
                                aria-label="Next company"
                            >
                                <ArrowRight size={18} />
                            </button>
                        </div>

                        <div className="card-container">
                            <svg className="lanyard">
                                <polyline />
                                <StrapStar />
                                <StrapStar />
                            </svg>
                            <div className="ring"></div>
                            <div className="connector"></div>
                            <div className="id-card">
                                <EmployeeIDCard
                                    employee={{
                                        name: OWNER.name,
                                        role: selectedWork.role,
                                        startDate: selectedWork.start_date,
                                        endDate: selectedWork.is_currently_working ? "Present" : selectedWork.end_date,
                                        photo: OWNER.photo,
                                    }}
                                    company={{
                                        name: selectedWork.company_name,
                                        logo: selectedWork.logo_url,
                                    }}
                                    orientation="landscape"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="work-details">
                        <header className="work-head">
                            <h2 className="work-company">{selectedWork.company_name}</h2>
                            <p className="work-role">{selectedWork.role}</p>
                            <p className="work-dates">
                                {selectedWork.start_date} - {selectedWork.is_currently_working ? "Present" : selectedWork.end_date}
                            </p>
                        </header>

                        <div className="work-section">
                            <h3 className="work-section-title">Skills</h3>
                            <ul className="job-skills">
                                {selectedWork.skills.map(skill => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="work-section">
                            <h3 className="work-section-title">Highlights</h3>
                            <ul className="job-accomplishments">
                                {selectedWork.accomplishments.map((item, index) => (
                                    <li key={index}>{item.text}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}