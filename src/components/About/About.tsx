import './About.css'

function About() {
    return (
        <section className="about" id="about">
            <div className={"about-container"}>
                <div className={"about-label"}>Sobre nosotros</div>
                <h2 className={"about-title"}>Software hecho <br /><span>con criterio</span></h2>
                <p className={"about-text"}>
                    RMZ Softwares es un estudio de desarrollo independiente especializado en
                    soluciones de software a medida. Desde aplicaciones móviles hasta sistemas
                    de gestión industrial, cada proyecto se construye con arquitectura limpia,
                    código mantenible y atención al detalle.
                </p>
                <p className={"about-text"}>
                    Un solo desarrollador. Cero intermediarios. Resultados reales.
                </p>
            </div>
        </section>        
    )
}
export default About;