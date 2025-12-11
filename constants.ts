import { BlogPost, Category } from './types';

export const CATEGORIES: Category[] = ['All', 'Technology', 'Design', 'Lifestyle', 'Travel', 'Productivity'];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "The Future of Minimalist Web Design",
    date: "October 24, 2023",
    category: "Design",
    readTime: "5 min read",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://picsum.photos/id/64/100/100"
    },
    image: "https://picsum.photos/id/20/1200/600",
    excerpt: "Why whitespace and typography are becoming the most important tools in a modern designer's toolkit.",
    content: `
      <p>In a world cluttered with information, minimalism isn't just an aesthetic choice; it's a necessity. The web has evolved from a chaotic collection of blinking gifs and marquee text into a refined platform for communication. But as we push forward, the definition of "minimalism" is changing.</p>

      <h3>The Return to Typography</h3>
      <p>For a long time, web design was about containers. Boxes inside boxes. Now, we are seeing a shift where typography <em>is</em> the interface. Large, bold headings and legible body copy are taking center stage. The reliance on heavy imagery is fading in favor of clean lines and negative space.</p>
      
      <blockquote>"Design is not just what it looks like and feels like. Design is how it works." — Steve Jobs</blockquote>

      <p>When we strip away the non-essential, we force ourselves to prioritize content. This is the heart of Blogify's design philosophy. We believe that the reader's experience should be uninterrupted by pop-ups, sticky sidebars, or auto-playing videos.</p>

      <h3>Mobile First, Content First</h3>
      <p>With mobile browsing surpassing desktop, the constraint of the small screen has been a blessing in disguise. It forced designers to stack elements vertically and think about hierarchy. If it doesn't fit on a phone screen, does it really need to be there?</p>
      
      <ul>
        <li><strong>Readability:</strong> Is the font size large enough? Is the contrast sufficient?</li>
        <li><strong>Speed:</strong> Fewer assets mean faster load times.</li>
        <li><strong>Focus:</strong> Directing the user's eye to what matters most.</li>
      </ul>

      <p>As we look to the future, expect to see even fewer borders and backgrounds. The content will float in whitespace, anchored only by strong alignment and grid systems.</p>
    `
  },
  {
    id: 2,
    title: "Mastering React Hooks: A Deep Dive",
    date: "November 2, 2023",
    category: "Technology",
    readTime: "8 min read",
    author: {
      name: "Alex Rivera",
      avatar: "https://picsum.photos/id/91/100/100"
    },
    image: "https://picsum.photos/id/0/1200/600",
    excerpt: "Understanding useEffect, useState, and custom hooks to write cleaner, more maintainable code.",
    content: `
      <p>React Hooks changed the game. They allowed functional components to hold state and perform side effects, effectively making class components obsolete for most new development. But with great power comes great responsibility—and plenty of ways to shoot yourself in the foot.</p>

      <h3>The Dependency Array Trap</h3>
      <p>The most common mistake developers make is lying to React about dependencies. If you use a variable inside <code>useEffect</code>, it belongs in the dependency array. Ignoring linter warnings here is the root cause of stale closures and infinite loops.</p>

      <p>Consider this pattern:</p>
      <pre class="bg-slate-100 dark:bg-slate-800 p-4 rounded-md overflow-x-auto my-4 text-sm font-mono text-slate-800 dark:text-slate-200">
useEffect(() => {
  const fetchData = async () => {
    const data = await api.get(query);
    setResult(data);
  };
  fetchData();
}, [query]); // Correct!
      </pre>

      <h3>Custom Hooks are the Secret Sauce</h3>
      <p>If you find yourself copying and pasting \`useEffect\` logic between components, it's time to extract a custom hook. Custom hooks allow you to encapsulate logic and share behavior without sharing UI.</p>

      <p>For example, a \`useWindowSize\` hook can be used in any component that needs to respond to viewport changes, keeping your main component clean and focused on rendering.</p>
    `
  },
  {
    id: 3,
    title: "Traveling Solo: Finding Yourself in Unknown Places",
    date: "December 15, 2023",
    category: "Travel",
    readTime: "6 min read",
    author: {
      name: "Jamie Chen",
      avatar: "https://picsum.photos/id/65/100/100"
    },
    image: "https://picsum.photos/id/48/1200/600",
    excerpt: "Why my trip to Kyoto taught me more about myself than any self-help book ever could.",
    content: `
      <p>There is a terrifying beauty in being completely anonymous in a city where you don't speak the language. I arrived in Kyoto with a backpack, a camera, and a profound sense of loneliness. Two weeks later, I left with a renewed sense of self.</p>

      <h3>The Silence of the Temples</h3>
      <p>Kyoto is a city of contrasts. The modern station is a steel behemoth, but a short bus ride takes you to temples that have stood for centuries. Walking through the Fushimi Inari shrine at dawn, before the crowds arrived, was a spiritual experience.</p>

      <img src="https://picsum.photos/id/122/800/400" alt="Kyoto scenery" class="w-full h-auto rounded-lg my-8 object-cover" />

      <p>Solo travel forces you to be present. You can't turn to a friend to distract you from an awkward moment or a long train ride. You have to sit with your thoughts. You have to navigate maps, decipher menus, and trust the kindness of strangers.</p>

      <h3>Lessons Learned</h3>
      <ol>
        <li><strong>Self-Reliance:</strong> You are capable of more than you think.</li>
        <li><strong>Openness:</strong> Being alone makes you more approachable to locals.</li>
        <li><strong>Freedom:</strong> Waking up with no plan and just following your curiosity is true liberty.</li>
      </ol>
      
      <p>If you've ever hesitated to travel because you didn't have a companion, go anyway. The world is waiting.</p>
    `
  },
  {
    id: 4,
    title: "Slow Living in a Fast World",
    date: "January 8, 2024",
    category: "Lifestyle",
    readTime: "4 min read",
    author: {
      name: "Marcus Thorne",
      avatar: "https://picsum.photos/id/68/100/100"
    },
    image: "https://picsum.photos/id/25/1200/600",
    excerpt: "Embracing a slower pace of life doesn't mean being unproductive. It means being intentional.",
    content: `
      <p>We wear "busy" as a badge of honor. "How are you?" "Oh, just so busy!" It's the default state of modern existence. But at what cost? Slow living is a movement that challenges the cult of speed.</p>

      <h3>Intentionality Over Speed</h3>
      <p>Slow living isn't about moving in slow motion. It's about doing things at the <em>right</em> speed. It's about savoring your morning coffee instead of gulping it down while checking emails. It's about single-tasking instead of multi-tasking.</p>

      <p>When we slow down, we actually notice the world around us. We notice the changing seasons, the taste of our food, the nuances in a conversation.</p>

      <h3>Practical Steps</h3>
      <p>You don't need to move to a cabin in the woods to practice slow living. Start small:</p>
      <ul>
        <li>Turn off notifications for non-essential apps.</li>
        <li>Designate "screen-free" zones in your home (like the bedroom).</li>
        <li>Cook a meal from scratch once a week.</li>
        <li>Go for a walk without your phone.</li>
      </ul>
    `
  },
  {
    id: 5,
    title: "Deep Work: Rules for Focused Success",
    date: "February 12, 2024",
    category: "Productivity",
    readTime: "7 min read",
    author: {
      name: "Sarah Jenkins",
      avatar: "https://picsum.photos/id/64/100/100"
    },
    image: "https://picsum.photos/id/60/1200/600",
    excerpt: "Distraction is the enemy of depth. Here is how to reclaim your focus.",
    content: `
      <p>Cal Newport's concept of "Deep Work" is more relevant than ever. With Slack, Email, and Social Media constantly pinging us, our ability to focus on cognitively demanding tasks is atrophying.</p>
      
      <h3>The Shallow Work Trap</h3>
      <p>Most of us spend our days in "shallow work"—logistical-style tasks, like answering emails or attending meetings, that can be performed while distracted. These tasks create the illusion of productivity but rarely create new value.</p>
      
      <h3>Strategies for Depth</h3>
      <p>To produce work that matters, we need to go deep. Here are three strategies:</p>
      
      <h4>1. The Monastic Philosophy</h4>
      <p>Eliminate all distractions. This might mean working from a library or shutting off the internet for 4 hours a day.</p>
      
      <h4>2. The Rhythmic Philosophy</h4>
      <p>Create a routine. Every day from 8am to 10am is deep work time. No exceptions.</p>
      
      <h4>3. The Journalistic Philosophy</h4>
      <p>Fit deep work into any available gap. This is hard and requires high mental discipline, but is flexible for busy schedules.</p>
    `
  },
  {
    id: 6,
    title: "Typography Rules Every Developer Should Know",
    date: "March 5, 2024",
    category: "Design",
    readTime: "5 min read",
    author: {
      name: "Alex Rivera",
      avatar: "https://picsum.photos/id/91/100/100"
    },
    image: "https://picsum.photos/id/30/1200/600",
    excerpt: "Line height, measure, and scale. Simple rules to instantly improve your UI.",
    content: `
      <p>You don't need to be a graphic designer to make text look good. Typography is 90% of the web. If you get the type right, the design often takes care of itself.</p>

      <h3>1. Limit Line Length</h3>
      <p>The optimal line length for body text is between 50-75 characters. Anything longer, and the reader's eye has trouble tracking back to the start of the next line. Use <code>max-width: 65ch</code> in your CSS.</p>

      <h3>2. Generous Line Height</h3>
      <p>Default line heights are usually too tight. For body text, aim for a unitless line-height of 1.5 to 1.7. This adds whitespace between lines (leading) and improves readability significantly.</p>

      <h3>3. Establish a Scale</h3>
      <p>Don't pick font sizes randomly. Use a modular scale (like 1.25 or 1.333) to determine your h1, h2, h3, and p sizes. This ensures a harmonious relationship between elements.</p>
    `
  }
];