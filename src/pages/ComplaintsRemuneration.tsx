import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useT } from '../hooks/useT'
import { complaintsTranslations } from '../i18n/translations/complaints'
import PolicyBlocks from '../components/shared/PolicyBlocks'
import Footer from '../components/layout/Footer'

export default function ComplaintsRemuneration() {
  const t = useT(complaintsTranslations)
  useDocumentTitle(t.docTitle)

  return (
    <>
      <article className="blog-post">
        <div className="blog-post-inner">
          <h1 className="blog-post-title">{t.title}</h1>
          <p className="blog-post-meta">{t.lastUpdated}</p>

          <PolicyBlocks blocks={t.blocks} />
        </div>
      </article>

      <Footer />
    </>
  )
}
