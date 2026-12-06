import Navbar from "./component/navbar"
import Hero from "./component/hero"
import About from "./component/about"
import Work from "./component/work"
import Project from "./component/project"
import Contact from "./component/contact"
import MediaLoadingScreen from "./component/MediaLoadingScreen"
import './App.css'

export default function App() {
    return (
        <>
            <MediaLoadingScreen />
            <Navbar />
            <div className="main-container">
                <Hero />
                <About />
                <Work />
                <Project />
                <Contact />
            </div>
        </>
    )
}
