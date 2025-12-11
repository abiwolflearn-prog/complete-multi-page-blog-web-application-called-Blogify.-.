export interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string; // Could be markdown or HTML string
  image: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
}

export type Category = 'All' | 'Technology' | 'Design' | 'Lifestyle' | 'Travel' | 'Productivity';
