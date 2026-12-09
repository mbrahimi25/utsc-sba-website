import Navbar from "@/components/Navbar";
import { Pattern as HomepageCarousel } from "@/components/examples/homepage_carousel"
import ArticleEventCard from "@/components/ArticleEventCard";
import Footer from "@/components/Footer";
import { articles } from "@/data/articles";
import { events } from "@/data/events";

import { Analytics } from '@vercel/analytics/next';

export default function Home() {

  const latestArticle = articles[0];
  const latestEvent = events[0];
  // Takes first element from articles.ts and events.ts, and treats it as the most recent article/event
  // In the future, could switch this to taking the article with the most recent publishedAt date

  return (
    <main className="min-h-screen">
      <Analytics />

      <Navbar />

      <HomepageCarousel />

      <h1 className="mt-12 flex justify-center text-4xl font-bold">Latest</h1>

      <p className="mt-4 text-center text-xl">
        Articles and events on sports business stories worth knowing.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 max-w-4xl mx-auto justify-items-center">
      
        <ArticleEventCard
        title={latestArticle.title}
        image={latestArticle.image}
        description={latestArticle.description}
        author={latestArticle.author}
        date={latestArticle.date}
        link={latestArticle.link}/>

        <ArticleEventCard
        title={latestEvent.title}
        image={latestEvent.image}
        description={latestEvent.description}
        author={latestEvent.author}
        date={latestEvent.date}
        link={latestEvent.link}/>
              
      </div>

      <Footer />
    </main>
  );
}
