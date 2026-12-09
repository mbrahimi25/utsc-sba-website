import Navbar from "@/components/Navbar";
import ArticleHero from "@/components/ArticleHero"
import ArticleP from "@/components/ArticleP"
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
          a networking event which took place in the Instructional Centre at UTSC.
        </ArticleP>


      </div>

      <Footer />
    </main>
  );
}
