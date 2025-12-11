import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-12 py-12 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-serif text-lg font-medium text-slate-900 dark:text-white mb-4">Blogify</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          A minimalist reading experience for the modern web.
        </p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Twitter</a>
          <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">GitHub</a>
          <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">LinkedIn</a>
        </div>
        <p className="mt-8 text-xs text-slate-400">
          © {new Date().getFullYear()} Blogify. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;