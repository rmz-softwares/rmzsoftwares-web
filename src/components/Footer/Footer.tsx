import './Footer.css'
import {useTranslation} from "react-i18next";
import {LanguageService} from "../../services/LanguageService.ts";


function Footer() {
    const { t } = useTranslation();
    const language = LanguageService.getLanguage();
    
    return (
        <footer className={"footer"}>
            <p>{t('footer.copyright', { year: 2026 })}</p>
            <div className={"footer-lang"}>
                <span onClick={() => LanguageService.setLanguage("es")} className={language === "es" ? "active" : ""}>ES</span>
                <span onClick={() => LanguageService.setLanguage("en")} className={language === "en" ? "active" : ""}>EN</span>
            </div>
        </footer>
    )
}
export default Footer;