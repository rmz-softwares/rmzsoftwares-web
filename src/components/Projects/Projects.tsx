import './Projects.css'

function Projects() {
    return (
        <section className="projects" id="projects">
            <div className={"projects-container"}>
                <div className={"projects-label"}>Proyectos</div>
                <h2 className={"projects-title"}>Lo que estamos<br /><span>construyendo</span></h2>
                <div className={"projects-grid"}>
                    <div className={"project-card featured"}>
                        <div className={"project-status"}>En desarrollo</div>
                        <h3>Clerk</h3>
                        <p>Software de monitorización para líneas de producción. Detecta fallos de lectura en tiempo real y lanza alertas automáticas cuando algo no va como debe.</p>
                        <div className={"project-tags"}>
                            <span>.NET</span>
                            <span>React</span>
                            <span>Computer Vision</span>
                        </div>
                    </div>

                    <div className={"project-card"}>
                        <div className={"project-status coming"}>Próximamente</div>
                        <h3>Más proyectos</h3>
                        <p>Nuevas soluciones en camino. El catálogo crece.</p>
                    </div>  
                </div>
            </div>
        </section>
    )
}
export default Projects;