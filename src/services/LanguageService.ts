import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import es from "../locales/es.json";
import en from "../locales/en.json";

export class LanguageService {
    public static async initialize(): Promise<void> {
        await i18n
            .use(initReactI18next)
            .init({
                resources: {
                    es: { translation: es },
                    en: { translation: en }
                },
                lng: localStorage.getItem("language") 
                    ?? navigator.language.split("-")[0],
                fallbackLng: "es",
                supportedLngs: ["es", "en"],
                interpolation: {
                    escapeValue: false
                }
            })
    }
    
    public static async setLanguage(language: string): Promise<void> {
        await i18n.changeLanguage(language);
        localStorage.setItem("language", language);
    }
    
    public static getLanguage(): string {
        return i18n.resolvedLanguage ?? "es";
    }
}