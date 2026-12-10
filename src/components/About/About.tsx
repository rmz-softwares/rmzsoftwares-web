import './About.css'
import {Trans, useTranslation} from "react-i18next";

function About() {
    const { t } = useTranslation();
    return (
        <section className="about" id="about">
            <div className={"about-container"}>
                <div className={"about-label"}>{t("about.label")}</div>
                <h2 className={"about-title"}>
                    <Trans
                        i18nKey={"about.title"}
                        components={{
                            highlight: <span />
                        }}
                    />
                </h2>
                <p className={"about-text"}>
                    {t("about.text")}
                </p>
                <p className={"about-text"}>
                    {t("about.subtitle")}
                </p>
            </div>
        </section>        
    )
}
export default About;