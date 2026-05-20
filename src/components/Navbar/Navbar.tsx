import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])
    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <a href={"#hero"} className={"navbar-logo"}>RMZ <span>Softwares</span></a>
            <ul className={"navbar-links"}>
                <li><a href={"#about"}>Sobre nosotros</a> </li>
                <li><a href="#projects">Proyectos</a></li>
                <li><a href="#contact" className="cta">Contacto</a></li>
            </ul>
        </nav>
    )
}
export default Navbar;