import React from 'react';
import { Calendar, User, ArrowRight, BookOpen, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { BLOG_POSTS } from '../data';

interface BlogProps {
  onNavigate: (path: string) => void;
}

export default function Blog({ onNavigate }: BlogProps) {
  return (
    <PageTransition>
      {/* Blog Header banner */}
      <section className="relative py-20 bg-charcoal-900/30 border-b border-charcoal-900 overflow-hidden -mt-24">
        <div className="absolute inset-0 z-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=1600"
            alt="Blog background decoration"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 via-transparent to-charcoal-950" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-4 pt-12">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-gold-500">The Ledger of Taste</span>
          <h1 className="font-serif text-4xl sm:text-5xl text-white font-extrabold tracking-tight">
            Aurelius Chronicles
          </h1>
          <p className="text-sm text-gold-100/70 max-w-xl mx-auto font-light leading-relaxed">
            Delve into rare ingredients sourcing diaries, plating structures, and historical cellar stories compiled by our sommeliers and master chefs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blog-posts-grid">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              id={`blog-article-${post.slug}`}
              className="bg-charcoal-900/40 border border-charcoal-900 rounded-sm overflow-hidden flex flex-col justify-between group hover:border-gold-500/20 transition-all duration-400"
            >
              {/* Featured Image */}
              <div
                className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                onClick={() => onNavigate(`#/blog/${post.slug}`)}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/40 via-transparent to-transparent" />
                
                {/* Category tag */}
                <div className="absolute bottom-3 left-3 bg-charcoal-950/90 text-gold-500 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none border border-gold-500/10">
                  {post.category}
                </div>
              </div>

              {/* Excerpt and meta info */}
              <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                <div className="space-y-3 text-left">
                  <div className="flex items-center gap-4 text-[10px] font-mono text-charcoal-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} className="text-gold-500" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-gold-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3
                    onClick={() => onNavigate(`#/blog/${post.slug}`)}
                    className="font-serif text-lg text-white group-hover:text-gold-300 transition-colors font-medium leading-snug cursor-pointer line-clamp-2"
                  >
                    {post.title}
                  </h3>

                  <p className="text-xs text-charcoal-400 leading-relaxed font-light line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read article button */}
                <div className="pt-6 border-t border-charcoal-900 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-charcoal-500 font-mono">By {post.author.split(' ').pop()}</span>
                  
                  <button
                    onClick={() => onNavigate(`#/blog/${post.slug}`)}
                    className="inline-flex items-center gap-1.5 font-semibold text-gold-500 hover:text-gold-300 uppercase tracking-wider text-[11px] transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </PageTransition>
  );
}
