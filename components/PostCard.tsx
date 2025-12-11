import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';
import { Clock, ArrowRight } from 'lucide-react';

interface PostCardProps {
  post: BlogPost;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="group flex flex-col h-full bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200 shadow-sm">
          {post.category}
        </div>
      </div>
      
      <div className="flex flex-col flex-grow p-6 sm:p-8">
        <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-3 space-x-2">
          <time dateTime={post.date}>{post.date}</time>
          <span>•</span>
          <span className="flex items-center"><Clock size={12} className="mr-1" /> {post.readTime}</span>
        </div>
        
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
          <Link to={`/post/${post.id}`}>
            {post.title}
          </Link>
        </h2>
        
        <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-3 leading-relaxed flex-grow">
          {post.excerpt}
        </p>
        
        <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full" />
            <span className="text-xs font-medium text-slate-900 dark:text-slate-200">{post.author.name}</span>
          </div>
          
          <Link 
            to={`/post/${post.id}`}
            className="inline-flex items-center text-sm font-semibold text-primary hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
          >
            Read More <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;