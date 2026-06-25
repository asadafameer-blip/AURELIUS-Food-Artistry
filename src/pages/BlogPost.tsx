import React, { useMemo } from 'react';
import { Calendar, Clock, User, ArrowLeft, Share2, Sparkles } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { BLOG_POSTS } from '../data';

interface BlogPostProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export default function BlogPost({ slug, onNavigate }: BlogPostProps) {
  const post = useMemo(() => {
    return BLOG_POSTS.find(p => p.slug === slug);
  }, [slug]);

  if (!post) {
    return (
      <PageTransition>
        <div className="max-w-md mx-auto text-center py-20 px-4 space-y-6" id="blog-not-found">
          <h2 className="font-serif text-3xl text-white font-bold">Chronicle Not Found</h2>
          <p className="text-xs text-charcoal-400">
            This culinary journal entry may have returned to our private archive or does not exist.
          </p>
          <button
            onClick={() => onNavigate('#/blog')}
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-charcoal-950 font-bold text-[11px] tracking-widest uppercase py-3.5 px-6 rounded-none cursor-pointer"
          >
            <ArrowLeft size={13} />
            Back to All Chronicles
          </button>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      {/* Article Hero banner */}
      <section className="relative py-24 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6 pt-16 text-left" id="blog-post-header">
          
          {/* Back button */}
          <button
            onClick={() => onNavigate('#/blog')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-500 hover:text-gold-300 uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={13} />
            <span>Back to Chronicles</span>
          </button>

          <div className="space-y-4">
            <span className="inline-block bg-gold-500/10 text-gold-500 text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-none border border-gold-500/20">
              {post.category}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-extrabold tracking-tight leading-tight max-w-3xl">
              {post.title}
            </h1>

            {/* Meta tags bar */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-charcoal-400 pt-2 border-t border-charcoal-900/60 font-mono">
              <span className="flex items-center gap-1.5">
                <User size={13} className="text-gold-500" />
                {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-gold-500" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="text-gold-500" />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main post text content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 relative z-10">
        <article className="prose prose-invert prose-gold text-charcoal-300 max-w-none text-sm sm:text-base leading-relaxed space-y-6 font-light">
          
          {/* Render paragraph chunks */}
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('###')) {
              // Header 3
              return (
                <h3 key={idx} className="font-serif text-lg sm:text-xl text-white font-bold tracking-wide pt-4 mb-2">
                  {paragraph.replace('###', '').trim()}
                </h3>
              );
            }
            return (
              <p key={idx} className="text-charcoal-400 font-sans leading-relaxed">
                {paragraph.trim()}
              </p>
            );
          })}

        </article>

        {/* Footer of blog post */}
        <div className="mt-16 pt-8 border-t border-charcoal-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-charcoal-500 font-mono">
            <Sparkles size={13} className="text-gold-500" />
            <span>Aurelius Food &amp; Artistry Publication Ledger</span>
          </div>
          
          <button
            onClick={() => {
              // Copy to clipboard mock or alert
              navigator.clipboard.writeText(window.location.href);
              alert("Chronicle URL Copied! Share this dining masterpiece.");
            }}
            className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Share2 size={13} />
            <span>Share Chronicle</span>
          </button>
        </div>

      </div>
    </PageTransition>
  );
}
