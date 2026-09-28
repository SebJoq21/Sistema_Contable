import type { ArticleBlock, ListItem } from '../../data/blogPosts'

interface ListItemsProps {
  items: ListItem[]
  ordered?: boolean
}

function ListItems({ items, ordered }: ListItemsProps) {
  const ListTag = ordered ? 'ol' : 'ul'
  return (
    <ListTag
      className={`space-y-3 leading-relaxed text-[#5B6B7D] ${
        ordered ? 'list-decimal pl-6' : 'list-disc pl-6'
      }`}
    >
      {items.map((item, idx) => (
        <li key={item.lead ?? `${item.text.slice(0, 24)}-${idx}`}>
          {item.lead && (
            <>
              <strong className="font-semibold text-[#152238]">{item.lead}</strong>{' '}
            </>
          )}
          {item.text}
        </li>
      ))}
    </ListTag>
  )
}

interface ArticleBodyRendererProps {
  body?: ArticleBlock[]
  image: string
  imageAlt?: string
}

// Recorre el array body del post y renderiza cada bloque según su type.
// Tipos: paragraph, heading, image, orderedList, unorderedList.
export default function ArticleBodyRenderer({ body = [], image, imageAlt = '' }: ArticleBodyRendererProps) {
  return (
    <div className="space-y-6">
      {body.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={i} className="leading-relaxed text-[#5B6B7D]">
                {block.boldLead && (
                  <>
                    <strong className="font-semibold text-[#152238]">
                      {block.boldLead}
                    </strong>
                  </>
                )}
                {block.text}
              </p>
            )
          case 'heading':
            return (
              <h2 key={i} className="pt-2 font-serif text-2xl text-[#152238] md:text-3xl">
                {block.text}
              </h2>
            )
          case 'image':
            return (
              <figure key={i} className="overflow-hidden">
                <img
                  src={block.src ?? image}
                  alt={imageAlt}
                  className="max-h-[520px] w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <figcaption className="mt-2 text-center text-sm italic text-[#5B6B7D]">
                  {block.caption}
                </figcaption>
              </figure>
            )
          case 'orderedList':
            return <ListItems key={i} items={block.items} ordered />
          case 'unorderedList':
            return <ListItems key={i} items={block.items} />
          default:
            return null
        }
      })}
    </div>
  )
}
