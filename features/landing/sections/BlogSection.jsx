import Link from "next/link";
import Image from "next/image";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import { blogData } from "@/features/landing/data/landing-data";
import blogImg from "@/assets/images/blog-img.jpg";

function BlogCard({ post, index }) {
  return (
    <article className="blog-card bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
      {/* Image */}
      <div className="relative h-60 w-full overflow-hidden">
        <Image 
          src={blogImg} 
          alt={post.title} 
          fill
          className="object-cover" 
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-3">
          {post.excerpt}
        </p>
        <Link
          href={post.readMoreLink}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-800 uppercase tracking-wider hover:text-black transition-colors underline underline-offset-4"
        >
          READ NOW
        </Link>
      </div>
    </article>
  );
}

export default function BlogSection() {
  return (
    <section id="blog" className="py-16 md:py-20 bg-[#f8f8f8] min-h-[740px] flex items-center">
      <Container>
        <SectionHeader
          badge="Our Blogs"
          title="Stay Updated with current trends"
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogData.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
