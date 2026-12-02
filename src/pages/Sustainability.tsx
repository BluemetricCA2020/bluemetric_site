import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useT } from '../hooks/useT'
import { sustainabilityTranslations } from '../i18n/translations/sustainability'
import Footer from '../components/layout/Footer'

export default function Sustainability() {
  const t = useT(sustainabilityTranslations)
  useDocumentTitle(`${t.title} | Bluemetric`)

  return (
    <>
      <article className="blog-post">
        <div className="blog-post-inner">
          <h1 className="blog-post-title">{t.title}</h1>
          <p className="blog-post-meta">{t.lastUpdated}</p>

          <div className="blog-post-body">
            {t.blocks.map((block, i) => {
              if (block.type === 'h2') return <h2 key={i}>{block.text}</h2>
              if (block.type === 'h3') return <h3 key={i}>{block.text}</h3>
              return <p key={i}>{block.text}</p>
            })}
          </div>
        </div>
      </article>

      <Footer />
    </>
  )
}
