import sarranLogo from "../assets/logo/sarranLogo.png"

export default function Hero() {
    return (
        <section id="hero">
            <div className="hero-container">
                <img src={sarranLogo} alt="" aria-hidden="true" />
                <h1>SARRAN</h1>
            </div>
        </section>
    )
}