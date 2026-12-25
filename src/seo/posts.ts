import type { BLOG_SLUGS } from "./routes";

export interface Post { slug: (typeof BLOG_SLUGS)[number]; title: string; seoTitle: string; excerpt: string; minutes: number }

/** The English guides, in reading order. */
export const POSTS: Post[] = [
  { slug: "wpm-test", title: "WPM test: what words per minute really means", seoTitle: "WPM Test: What Words Per Minute Really Means | GOATTYPE", excerpt: "What is counted, why your number changes from site to site, and how to get one you can trust.", minutes: 4 },
  { slug: "good-typing-speed-benchmarks", title: "What is a good typing speed?", seoTitle: "Good Typing Speed: Average WPM and Percentiles | GOATTYPE", excerpt: "The average is 52 WPM. Where that figure comes from, and how you compare.", minutes: 4 },
  { slug: "1-minute-typing-test", title: "1 minute typing test: what's a good score?", seoTitle: "1 Minute Typing Test: Average Scores and Tips | GOATTYPE", excerpt: "Why one minute is the standard, how your score compares and a routine that raises it.", minutes: 3 },
  { slug: "touch-typing-for-beginners", title: "Touch typing for beginners", seoTitle: "Touch Typing for Beginners: Step-by-Step Guide | GOATTYPE", excerpt: "From the home row to typing without looking: which finger goes where, and in what order to learn it.", minutes: 6 },
  { slug: "how-to-increase-typing-speed", title: "How to increase your typing speed", seoTitle: "How to Increase Your Typing Speed: 4-Week Plan | GOATTYPE", excerpt: "Accuracy first, then rhythm, then the keys you miss: a plan for four weeks.", minutes: 8 },
  { slug: "touch-typing-mistakes", title: "10 touch typing mistakes that slow you down", seoTitle: "10 Touch Typing Mistakes and How to Fix Them | GOATTYPE", excerpt: "The habits that quietly cap your speed, with a fix for each.", minutes: 7 },
  { slug: "typing-test-for-job-interview", title: "How to prepare for a typing test for a job", seoTitle: "Typing Test for a Job: Required WPM and How to Prepare", excerpt: "What employers measure, what they ask for and how to use the week before.", minutes: 5 },
  { slug: "qwerty-vs-dvorak-vs-colemak", title: "QWERTY vs Dvorak vs Colemak", seoTitle: "QWERTY vs Dvorak vs Colemak: Measured on Real Text", excerpt: "How far your fingers travel on each layout, measured on 2,000 words. With a tool for your own text.", minutes: 6 },
  { slug: "typing-ergonomics", title: "How to sit when you type a lot", seoTitle: "Typing Ergonomics: Desk, Chair, Wrists and Breaks | GOATTYPE", excerpt: "A two-minute check for elbows, wrists and screen, based on the advice of two safety agencies.", minutes: 5 },
  { slug: "typing-test-online", title: "How an online typing test works", seoTitle: "Typing Test Online: How It Works and How to Score Higher", excerpt: "What happens between your first key press and your score, and how to raise it.", minutes: 4 },
];
