// data/events.ts

export interface Event {
  title: string;
  image: string;
  description?: string;
  author: string;
  date: string; // Format: "Month YYYY"
  publishedAt: string; // Format: "YYYY-MM-DD"
  link: string;
}

export const events: Event[] = [
    {
        title: "Networking Night Recap",
        image: "/2026_networking/2026_networking_thumb.webp",
        description: "An overview of the 2026 Off the Field, On the Network event",
        author: "Mohamed Brahimi",
        date: "December 2026",
        publishedAt: "2026-12-09",
        link: "/events/networking-recap-2026",
    },
  
];