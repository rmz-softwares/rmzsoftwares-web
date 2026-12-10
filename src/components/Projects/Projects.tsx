import './Projects.css'
import {Trans, useTranslation} from "react-i18next";

function Projects() {
    const { t } = useTranslation();
    return (
        <section className="projects" id="projects">
            <div className={"projects-container"}>
                <div className={"projects-label"}>{t("projects.label")}</div>
                <h2 className={"projects-title"}>
                    <Trans
                        i18nKey={"projects.title"}
                        components={{
                            highlight: <span />
                        }}
                    />
                </h2>
                <div className={"projects-grid"}>
                    <div className={"project-card featured"}>
                        <div className={"project-status"}>En desarrollo</div>
                        <h3>Evazomb</h3>
                        <p>
                            <Trans
                                i18nKey={"projects.evazomb.description"}
                                components={{
                                    gilgo: (
                                        <a
                                            href={"https://gilgostudio.com"}
                                            target={"_blank"}
                                            rel={"noopener noreferrer"}
                                        />
                                    )
                                }}
                            />
                        </p>
                        <div className={"project-tags"}>
                            <span>.NET</span>
                            <span>Unity</span>
                        </div>
                    </div>

                    <div className={"project-card"}>
                        <div className={"project-status coming"}>{t("projects.status.coming")}</div>
                        <h3>{t("projects.upcoming.title")}</h3>
                        <p>{t("projects.upcoming.description")}</p>
                    </div>  
                </div>
            </div>
        </section>
    )
}
export default Projects;