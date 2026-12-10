import { useState, useEffect } from 'react'
import './Navbar.css'
import {useTranslation} from "react-i18next";

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const { t } = useTranslation();
    
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])
    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <a href={"#hero"} className={"navbar-logo"}>RMZ <span>Softwares</span></a>
            <ul className={"navbar-links"}>
                <li><a href={"#about"}>{t("navbar.about")}</a> </li>
                <li><a href="#projects">{t("navbar.projects")}</a></li>
                <li><a href="#contact" className="cta">{t("navbar.contact")}</a></li>
            </ul>
        </nav>
    )
}
export default Navbar;