import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowLeft, Calendar, User, Clock, Share2, Check } from 'lucide-react';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  
  const post = BLOG_POSTS.find((p) => p.id === Number(id));

  // Determine prev/next posts
  const currentIndex = BLOG_POSTS.findIndex(p => p.id === Number(id));
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost = currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null;

  useEffect(() => {
    if (!post) return;
    
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-in">
        <h2 className="text-3xl font-serif font-bold text-slate-800 dark:text-white mb-4">Post not found</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">The article you are looking for does not exist.</p>
        <Link to="/" className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-blue-600 transition-colors">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <article className="animate-fade-in">
      {/* Reading Progress Bar */}
      <div 
        className="fixed top-20 left-0 h-1 bg-primary z-40 transition-all duration-100 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Back Link */}
      <div className="mb-8">
        <Link 
          to="/" 
          className="inline-flex items-center text-slate-500 hover:text-primary transition-colors font-medium group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Articles
        </Link>
      </div>

      {/* Header */}
      <header className="mb-12 max-w-4xl mx-auto text-center">
        <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-primary uppercase bg-blue-50 dark:bg-blue-900/30 rounded-full">
          {post.category}
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-8">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-500 dark:text-slate-400 text-sm">
          <div className="flex items-center">
            <User size={16} className="mr-2" />
            <span className="font-medium text-slate-900 dark:text-slate-200">{post.author.name}</span>
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-2" />
            <time dateTime={post.date}>{post.date}</time>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-2" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-5xl mx-auto mb-16 rounded-2xl overflow-hidden shadow-lg">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-auto object-cover max-h-[600px]" 
        />
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto">
        <div 
          className="prose prose-lg prose-slate dark:prose-invert font-serif prose-headings:font-sans prose-headings:font-bold prose-a:text-primary hover:prose-a:text-blue-600 prose-img:rounded-xl"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Share Section */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">
            Thanks for reading!
          </p>
          <button 
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Share2 size={16} />}
            {copied ? 'Copied Link' : 'Share Post'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {prevPost ? (
            <Link 
              to={`/post/${prevPost.id}`}
              className="flex flex-col p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-md transition-all group text-right md:text-left"
            >
              <span className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold group-hover:text-primary transition-colors">Previous Article</span>
              <span className="font-serif font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-2">{prevPost.title}</span>
            </Link>
          ) : <div />}
          
          {nextPost ? (
            <Link 
              to={`/post/${nextPost.id}`}
              className="flex flex-col p-6 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 dark:hover:border-primary/50 hover:shadow-md transition-all group text-right"
            >
              <span className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold group-hover:text-primary transition-colors">Next Article</span>
              <span className="font-serif font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-2">{nextPost.title}</span>
            </Link>
          ) : <div />}
        </nav>
      </div>
    </article>
  );
};

export default PostDetail;