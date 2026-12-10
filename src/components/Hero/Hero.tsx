import './Hero.css'
import logo from '../../assets/rmz softwares without bg.png'
import {useTranslation} from "react-i18next";
function Hero() {
    const { t } = useTranslation();
    return (
        <section className={"hero"} id={"hero"}>
            <div className={"hero-glow"} />
            <div className={"hero-content"} >
                <img src={logo} alt={"RMZ Softwares"} className={"hero-logo"} />
                <p className={"hero-tagline"}>{t("hero.title")}</p>
                <a href={"#contact"} className={"hero-cta"}>{t("hero.contact")}</a>
            </div>
        </section>
    )
}
export default Hero;