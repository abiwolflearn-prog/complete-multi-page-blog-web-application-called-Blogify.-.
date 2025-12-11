import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto py-12 animate-fade-in">
      <h1 className="text-4xl sm:text-5xl font-serif font-bold text-slate-900 dark:text-white mb-8">About Blogify</h1>
      <div className="prose prose-lg prose-slate dark:prose-invert font-serif">
        <p className="lead text-xl text-slate-600 dark:text-slate-300">
          Blogify was born out of a desire for simplicity. In a web ecosystem dominated by ads, pop-ups, and distractions, we wanted to build a sanctuary for readers.
        </p>
        <p>
          We believe that reading online should be just as comfortable as reading a book. That means:
        </p>
        <ul>
          <li>High contrast typography that is easy on the eyes.</li>
          <li>Generous whitespace to let the content breathe.</li>
          <li>No tracking, no invasive ads, and no clutter.</li>
        </ul>
        <h3>Our Tech Stack</h3>
        <p>
          This blog is built with modern technologies to ensure speed and reliability:
        </p>
        <ul>
          <li><strong>React:</strong> For a smooth, single-page application experience.</li>
          <li><strong>TypeScript:</strong> For type-safe, maintainable code.</li>
          <li><strong>Tailwind CSS:</strong> For a responsive, utility-first design system.</li>
        </ul>
        <p>
          Whether you are here to learn about technology, design, or just to read a good story, we hope you enjoy your stay.
        </p>
      </div>
    </div>
  );
};

export default About;