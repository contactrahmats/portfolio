import { LANGUAGES, useLanguage } from '../i18n/LanguageContext'

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()
  return (
    <div role="group" aria-label={t.language} className="inline-flex rounded-full bg-offwhite border border-hairline p-0.5">
      {LANGUAGES.map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          lang={code}
          className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-colors ${
            lang === code ? 'bg-indigo text-white' : 'text-muted hover:text-indigo'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}
