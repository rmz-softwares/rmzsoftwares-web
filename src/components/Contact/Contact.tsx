import './Contact.css'

function Contact() {
    return (
        <section className="contact" id="contact">
            <div className={"contact-container"}>
                <div className={"contact-label"}>Contacto</div>
                <h2 className={"contact-title"}>¿Hablamos?</h2>
                <p className={"contact-text"}>
                    ¿Tienes un proyecto en mente o quieres saber más sobre nuestro trabajo? Escríbenos.
                </p>
                <a className={"contact-links"}>
                    <a href={"mailto:rubenmz2000@gmail.com"} className={"contact-cta"}>
                        rubenmz2000@gmail.com
                    </a>
                    <a href={"https://github.com/rubenmz2000"} target={"_blank"} rel={"noreferrer"} className={"contact-github"}>
                        GitHub
                    </a>
                </a>
            </div>            
        </section>
    )
}
export default Contact;