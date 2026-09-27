import BlogPostCard from '../blog/BlogPostCard.jsx'
import { blogPosts } from '../../data/blogPosts.js'

export default function BlogGridSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
