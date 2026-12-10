import './Contact.css'
import {useTranslation} from "react-i18next";

function Contact() {
    const { t } = useTranslation();
    return (
        <section className="contact" id="contact">
            <div className={"contact-container"}>
                <div className={"contact-label"}>
                    {t("contact.label")}
                </div>
                <h2 className={"contact-title"}>
                    {t("contact.title")}
                </h2>
                <p className={"contact-text"}>
                    {t("contact.description")}
                </p>
                <a className={"contact-links"}>
                    <a href={"mailto:rubenmz2000@gmail.com"} className={"contact-cta"}>
                        {t("contact.cta")}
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