import Navbar from "@/components/Navbar";
import ArticleHero from "@/components/ArticleHero"
import ArticleP from "@/components/ArticleP"
import ArticleUL from "@/components/ArticleUL"
import ArticleCarousel from "@/components/ArticleCarousel";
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
      image="/2026_networking/2026_networking_thumb.webp"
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
          <li>Anthony Cicirello - Student Experience Team Lead, University of Toronto Scarborough</li>
          <ArticleP>
            A proud UTSC alumnus with over 20 years of involvement in the university community as a student, 
            coach, staff member, and mentor. Drawing on his extensive background in university life as well as 
            soccer and volleyball coaching, he has mentored over 1,000 student-athletes and brought valuable 
            perspectives on leadership development and student engagement.
          </ArticleP>

          <li>Gabriela Estrada - Executive Director, Girls Forward Foundation</li>
          <ArticleP>
            A UTSC alumna, researcher, and sport advocate with over 17 years of experience in the sport and 
            physical activity sector. Gaby shared her passion for empowering girls through sport by championing 
            confidence, leadership, and inclusion.
          </ArticleP>

          <li>Anthony Morra - Entrepreneur & CEO, Bladetech Hockey</li>
          <ArticleP>
            A proud UTSC alumnus leading a hockey technology company focused on improving athlete performance. 
            He offered insights drawn from his experience at the intersection of business, sports, and innovation.
          </ArticleP>
        </ArticleUL>

        <ArticleCarousel
          images={[
            "/2026_networking/DSCF1731.webp",
            "/2026_networking/DSCF1722.webp",
            "/2026_networking/DSCF1734.webp",
          ]}
          alts={[
            "Event attendees at the photobooth alongside club executives Mohamed, Ahso, and Kai.", 
            "UTSC SBA president Sem holding a can of Red Bull.", 
            "Event attendees posing for a photo."
          ]}
          captions={[
            "Networking Night Photobooth! Ft. Mohamed, Ahso, and Kai", 
            "Mr. President himself with a Red Bull!", 
            "😁✌️"
          ]}
        />

      </div>

      <Footer />
    </main>
  );
}
