import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useT } from '../hooks/useT'
import { disclaimerTranslations } from '../i18n/translations/disclaimer'
import Footer from '../components/layout/Footer'

export default function Disclaimer() {
  const t = useT(disclaimerTranslations)
  useDocumentTitle(`${t.title} | Bluemetric`)

  return (
    <>
      <article className="blog-post">
        <div className="blog-post-inner">
          <h1 className="blog-post-title">{t.title}</h1>
          <p className="blog-post-meta">{t.lastUpdated}</p>

          <div className="blog-post-body">
            {t.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </>
  )
}
