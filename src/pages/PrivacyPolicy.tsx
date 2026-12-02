import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useT } from '../hooks/useT'
import { privacyTranslations } from '../i18n/translations/privacy'
import PolicyBlocks from '../components/shared/PolicyBlocks'
import Footer from '../components/layout/Footer'

export default function PrivacyPolicy() {
  const t = useT(privacyTranslations)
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
