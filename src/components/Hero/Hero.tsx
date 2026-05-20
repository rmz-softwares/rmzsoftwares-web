import './Hero.css'
import logo from '../../assets/rmz softwares without bg.png'
function Hero() {
    return (
        <section className={"hero"} id={"hero"}>
            <div className={"hero-glow"} />
            <div className={"hero-content"} >
                <img src={logo} alt={"RMZ Softwares"} className={"hero-logo"} />
                <p className={"hero-tagline"}>Code. Build. Ship.</p>
                <a href={"#contact"} className={"hero-cta"}>Contacto</a>
            </div>
        </section>
    )
}
export default Hero;