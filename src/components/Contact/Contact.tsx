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
                    {t("contact.descriptionComingSoon")}
                </p>
                <div className={"contact-links"}>
                    <button className={"contact-cta disabled"} disabled>
                        {t("contact.ctaComingSoon")}
                    </button>
                    <a href={"https://github.com/rubenmz2000"} target={"_blank"} rel={"noreferrer"} className={"contact-github"}>
                        GitHub
                    </a>
                </div>
            </div>            
        </section>
    )
}
export default Contact;