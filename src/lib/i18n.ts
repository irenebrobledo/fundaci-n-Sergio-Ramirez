import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav.talents": "Talents",
      "nav.news": "News",
      "nav.events": "Events",
      "nav.join": "Join",
      "nav.donate": "Donate Now",
      "home.hero.title": "Forging the Future of Sport.",
      "home.hero.subtitle": "We connect emerging talent with the best professional and academic opportunities in the sports world.",
      "home.fundraising.title": "Fundraising Goal",
      "home.fundraising.raised": "Raised",
      "home.fundraising.goal": "Goal",
      "home.fundraising.missing": "Missing",
      "athletes.title": "Talent Directory",
      "athletes.subtitle": "Explore the future of national sports.",
      "register.title": "Join the Elite",
      "profile.aspirations": "Aspirations",
      "profile.achievements": "Achievements Log"
    }
  },
  es: {
    translation: {
      "nav.talents": "Talentos",
      "nav.news": "Noticias",
      "nav.events": "Eventos",
      "nav.join": "Únete",
      "nav.donate": "Donar Ahora",
      "home.hero.title": "Forjando el Futuro del Deporte.",
      "home.hero.subtitle": "Conectamos el talento emergente con las mejores oportunidades profesionales y académicas del mundo deportivo.",
      "home.fundraising.title": "Meta de Recaudación",
      "home.fundraising.raised": "Recaudado",
      "home.fundraising.goal": "Objetivo",
      "home.fundraising.missing": "Faltante",
      "athletes.title": "Directorio de Talentos",
      "athletes.subtitle": "Explora el futuro del deporte nacional.",
      "register.title": "Únete a la Élite",
      "profile.aspirations": "Aspiraciones",
      "profile.achievements": "Bitácora de Logros"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
