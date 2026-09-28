import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays } from 'lucide-react'
import Tag from '../ui/Tag'
import type { BlogPost } from '../../data/blogPosts'

interface BlogPostCardProps {
  post: BlogPost
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E9EC] bg-white shadow-[0_10px_30px_rgba(21,34,56,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E15B32] hover:shadow-[0_20px_45px_rgba(225,91,50,0.18)]">
      <div className="relative overflow-hidden">
        <img src={post.image} alt="" className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        {post.watermark && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 font-serif text-[11px] font-bold tracking-wide text-[#152238]">
            ASESORIA
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B6B7D]">
          <CalendarDays size={14} className="text-[#E15B32]" />
          {post.dateDisplay}
        </p>
        {post.tag && (
          <div className="mt-3">
            <Tag>{post.tag}</Tag>
          </div>
        )}
        <h3 className="mt-3 font-serif text-xl leading-snug text-[#152238]">
          {post.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B6B7D]">
          {post.excerpt}
        </p>
        <Link
          to={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E15B32] hover:text-[#c94e2a]"
        >
          Leer artículo <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
