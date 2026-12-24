import Navbar from "@/components/Navbar";
import ArticleHero from "@/components/ArticleHero"
import ArticleP from "@/components/ArticleP"
import ArticleUL from "@/components/ArticleUL"
import Image from "next/image";
import Footer from "@/components/Footer";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Networking Night Recap | UTSC SBA',
  description: 'A recap of SBA\'s Networking Night event',
};

export default function NetworkingRecap2026() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <ArticleHero
      title="Off the Field, On the Network 2026 | Event Recap"
      author="Mohamed Brahimi"
      image="/2026_networking/IMG_2600.JPG"
      width={1166}
      height={468}
      caption="The 2026 Networking Night Panel"
      alt="Networking Night event panel having a conversation."
      date="December 2026"
      ></ArticleHero>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">

        <ArticleP>
          On November 24th, 2026, the Sports Business Association hosted "Off the Field, On The Network",
          a networking event which took place in the IC Atrium at UTSC. The event brought together students 
          and industry leaders to explore the intersection of sports, leadership, business, and student engagement.
        </ArticleP>

        <ArticleP>
          <b>Event Schedule:</b>
        </ArticleP>

        <ArticleUL>
          <li>4:45pm - Registration: Attendees arrived, checked in, and prepared for the evening.</li>
          <li>5:00pm - Panel Discussion: Industry professionals shared their insights, experiences, 
            and perspectives on key topics across the sports sector.</li>
          <li>5:40pm - Panel Q&A: Students had the opportunity to ask questions directly to the panelists 
            and gain deeper insights.</li>
          <li>6:10pm - Networking & Social: The evening wrapped up with open networking among attendees 
            and panelists, complete with free food and a photobooth to capture memories.</li>
        </ArticleUL>

        <ArticleP>
          <b>Featured Guest Speakers:</b>
        </ArticleP>

        <ArticleUL>
          <li>Anthony Cicirello</li>
          <li>Gabriela Estrada</li>
          <li>Anthony Morra</li>
        </ArticleUL>


      </div>

      <Footer />
    </main>
  );
}
