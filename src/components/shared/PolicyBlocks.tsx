import { Fragment } from 'react'

export type PolicyBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'title'; text: string }
  | { type: 'ul'; items: { label?: string; text: string }[] }
  | { type: 'contact'; emailLabel: string; addressLabel: string; address: string }

interface Section {
  title?: string
  blocks: PolicyBlock[]
}

function groupSections(blocks: PolicyBlock[]): Section[] {
  const sections: Section[] = [{ blocks: [] }]
  for (const block of blocks) {
    if (block.type === 'title') sections.push({ title: block.text, blocks: [] })
    else sections[sections.length - 1].blocks.push(block)
  }
  return sections
}

function renderBlock(block: PolicyBlock, i: number) {
  switch (block.type) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>
    case 'h3':
      return <h3 key={i}>{block.text}</h3>
    case 'p':
      return <p key={i}>{block.text}</p>
    case 'ul':
      return (
        <ul key={i}>
          {block.items.map((item, j) => (
            <li key={j}>
              {item.label && <strong>{item.label}</strong>}
              {item.label ? ' ' : ''}
              {item.text}
            </li>
          ))}
        </ul>
      )
    case 'contact':
      return (
        <p key={i}>
          {block.emailLabel} <a href="mailto:info@bluemetric.nl">info@bluemetric.nl</a>
          <br />
          {block.addressLabel} {block.address}
        </p>
      )
    default:
      return null
  }
}

export default function PolicyBlocks({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <>
      {groupSections(blocks).map((section, i) => (
        <Fragment key={i}>
          {section.title && (
            <h2 className="blog-post-title" style={{ marginTop: 64 }}>{section.title}</h2>
          )}
          <div className="blog-post-body">{section.blocks.map(renderBlock)}</div>
        </Fragment>
      ))}
    </>
  )
}
