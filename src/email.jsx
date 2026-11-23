import React from "react"
import emailjs from "@emailjs/browser"
import { CheckCircle2, Send, XCircle } from "lucide-react"

const FOLD_MS = 800
const RESULT_MS = 2600

export default function Email() {
  const form = React.useRef()
  const foldTimer = React.useRef(null)
  const [phase, setPhase] = React.useState("form")
  const [run, setRun] = React.useState(0)

  React.useEffect(() => () => window.clearTimeout(foldTimer.current), [])

  React.useEffect(() => {
    if (phase !== "success" && phase !== "error") return
    const timer = window.setTimeout(() => {
      setPhase("form")
      setRun(n => n + 1)
    }, RESULT_MS)
    return () => window.clearTimeout(timer)
  }, [phase])

  const sendEmail = (e) => {
    e.preventDefault()
    if (phase !== "form") return
    setPhase("folding")

    foldTimer.current = window.setTimeout(() => {
      setPhase("sending")

      emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      ).then(
        () => setPhase("success"),
        (error) => {
          console.error("EmailJS error:", error)
          setPhase("error")
        }
      )
    }, FOLD_MS)
  }

  const isBusy = phase === "folding" || phase === "sending"
  const showResult = phase === "success" || phase === "error"

  const formClass = [
    "contact-form",
    phase === "folding" ? "is-folding" : "",
    phase === "sending" || showResult ? "is-hidden" : "",
  ].filter(Boolean).join(" ")

  return (
    <>
      <form
        key={run}
        ref={form}
        className={formClass}
        onSubmit={sendEmail}
        aria-hidden={phase !== "form"}
      >
        <header className="contact-head">
          <h2>Send a message</h2>
          <p>Tell me about what you need.</p>
        </header>

        <div className="contact-row">
          <label className="contact-field">
            <span className="contact-label">Name</span>
            <input
              className="contact-input"
              type="text"
              name="name"
              placeholder="Your name"
              required
            />
          </label>

          <label className="contact-field">
            <span className="contact-label">Email</span>
            <input
              className="contact-input"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>
        </div>

        <label className="contact-field">
          <span className="contact-label">Subject</span>
          <input
            className="contact-input"
            type="text"
            name="subject"
            placeholder="What's this about?"
            required
          />
        </label>

        <label className="contact-field contact-field-message">
          <span className="contact-label">Message</span>
          <textarea
            className="contact-input contact-textarea"
            name="message"
            rows="5"
            placeholder="What would you like to talk about?"
            required
          />
        </label>

        <div className="contact-actions">
          <button className="contact-submit" type="submit" disabled={isBusy || showResult}>
            <Send size={16} />
            {isBusy ? "Sending..." : "Send message"}
          </button>
        </div>
      </form>

      {isBusy && (
        <div className="contact-overlay" aria-live="polite">
          <div className="envelope-enter">
            <div className={`envelope ${phase === "sending" ? "is-loading" : ""}`}>
              <div className="envelope-back" />
              <div className="envelope-letter" />
              <div className="envelope-front" />
              <div className="envelope-flap" />
              <div className="envelope-seal" />
            </div>

            {phase === "sending" && (
              <div className="envelope-dots">
                <span />
                <span />
                <span />
              </div>
            )}

            <span className="contact-overlay-text">
              {phase === "folding" ? "Preparing your message..." : "Sending..."}
            </span>
          </div>
        </div>
      )}

      {showResult && (
        <div className="contact-overlay">
          <div className={`contact-result ${phase === "error" ? "is-error" : ""}`} role="status">
            <span className="contact-result-icon">
              {phase === "success" ? <CheckCircle2 size={26} /> : <XCircle size={26} />}
            </span>
            <h3>{phase === "success" ? "Message sent!" : "Couldn't send"}</h3>
            <p>
              {phase === "success"
                ? "Thanks for reaching out — I'll get back to you soon."
                : "Something went wrong while sending. Please try again."}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
