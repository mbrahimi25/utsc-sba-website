import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import ExecutiveDepartments from "@/components/ExecutiveDepartments";
import Footer from "@/components/Footer";

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | UTSC SBA',
  description: 'Learn more about the Scarborough campus\' Sports Business Association.',
};

const departments = [
  {
    name: "Presidents and Operations",
    image: "/execs/team/presidents.webp",
    executives: [
      { name: "Sem Nyong", position: "Co-President", image: "/execs/individual/sem_head.webp", bio: "4th year Management & Marketing student. Favourite sport: Basketball", linkedin: "http://www.linkedin.com/in/sem-nyong-a1334b312" },
      { name: "Michael Aneke", position: "Co-President", image: "/execs/individual/michael_head.webp", bio: "4th year Management student specializing in Finance. Favourite sport: Soccer. Favourite team: Chelsea FC", linkedin: "https://www.linkedin.com/in/michaelaneke/" },
      { name: "Catalina Bedoya Fuller", position: "VP of Operations", image: "/execs/individual/catalina_head.webp", bio: "4th year Media Studies student. Favourite sport: Soccer. Favourite team: FC Barcelona", linkedin: "https://www.linkedin.com/in/catalina-bedoya-a599b8329/" },
    ],
  },
  {
    name: "Marketing and Representatives",
    image: "/execs/team/marketing_and_reps1.webp",
    executives: [
      { name: "Nathan Oribhabor", position: "Co-VP of Marketing", image: "/execs/individual/nathan_head2.webp", bio: "3rd year Arts Management and Media Studies student. Favourite sport: Hockey. Favourite team: Toronto Maple Leafs", linkedin: "https://www.linkedin.com/in/nathan-oribhabor-81755a323/" },
      { name: "Samten Loden", position: "Co-VP of Marketing", image: "/execs/individual/samten_head1.webp", bio: "4th year BBA Management student specializing in Human Resources. Favourite sport: Soccer", linkedin: "http://www.linkedin.com/in/samtenloden" },
      { name: "Alexia Lei", position: "Social Media Coordinator", image: "/execs/individual/alexia_head1.webp", bio: "4th year Social Sciences student. Favourite sport: F1. Favourite teams: Ferrari and McLaren" },
      { name: "Jovita Au", position: "Graphic Designer", image: "/execs/individual/jovita_head.webp", bio: "5th year Management and Marketing student. Favourite sport: Hockey. Favourite team: Toronto Maple Leafs", linkedin: "linkedin.com/in/jovita-au" },
      { name: "Audrey Sun", position: "Marketing & Photography", image: "/execs/individual/audrey_head.webp", bio: "2nd year MIB BBA student. Favourite sport: Skating", linkedin: "https://www.linkedin.com/in/audrey-sun-6a3655320/" },
      { name: "Arden Rego", position: "Student Engagement Coordinator", image: "/execs/individual/arden_head.webp", bio: "4th year Mental Health and Neuroscience student. Favourite sports: Soccer and Hockey. Favourite teams: Liverpool FC and the Ottawa Senators", linkedin: "https://www.linkedin.com/in/arden-rego/" },
      { name: "Layla Estey", position: "First Year Representative", image: "/execs/individual/layla_head.webp", bio: "1st Year Management student. Favourite sports: Basketball and Hockey. Favourite Athlete: Gabby Williams", linkedin: 'https://www.linkedin.com/in/layla-estey-8b66b2436/'},
      { name: "Alexander Skederidis", position: "First Year Representative", image: "/execs/individual/alex_head.webp", bio: "1st year Management and International Business student. Favourite sports: Soccer and Football", linkedin: 'https://www.linkedin.com/in/alexander-skederidis-b67318435/'},
    ],
  },
  {
    name: "Outreach",
    image: "/execs/team/outreach3.webp",
    executives: [
      { name: "Ahso Yun", position: "VP of Outreach", image: "/execs/individual/ahso_head.webp", bio: "2nd year BBA Co-op student specializing in Entrepreneurship. Favourite sport: Soccer. Favourite team: Manchester United", linkedin: "https://www.linkedin.com/in/ahso-yun-2oo6o529" },
      { name: "Julien Dimitriou", position: "Industry and Sponsorship Coordinator", image: "/execs/individual/julien_head.webp", bio: "2nd year BBA student specializing in Management and International Business. Favourite sport: Jujutsu. Favourite athlete: Ilia Topuria", linkedin: "https://www.linkedin.com/in/julien-dimitriou/" },
      { name: "Sean Park", position: "Outreach Coordinator", image: "/execs/individual/sean_head.webp", bio: "2nd year Business Administration and Management student. Favourite sport: Bodybuilding. Favourite athlete: Jay Cutler", linkedin: "https://www.linkedin.com/in/sean-park-76a7192b0/" },
      { name: "Yaqoob Darman", position: "Outreach Coordinator", image: "/execs/individual/yaqoob_head.webp", bio: "2nd year Management student. Favourite sport: Basketball. Favourite athlete: Kyrie Irving", linkedin: "https://www.linkedin.com/in/yaqoob-darman/" },
    ],
  },
  {
    name: "Events",
    image: "/execs/team/events2.webp",
    executives: [
      { name: "Elena Parennas", position: "VP of Events", image: "/execs/individual/elena_head.webp", bio: "3rd year Business Management student. Favourite sport: Soccer. Favourite team: FC Barcelona", linkedin: "https://www.linkedin.com/in/elena-parrenas" },
      { name: "Kyrie Ou", position: "Events Director", image: "/execs/individual/kyrie_head.webp", bio: "2nd year Statistics student. Favourite sport: Basketball", linkedin: "https://www.linkedin.com/in/kyrieouoft/" },
      { name: "Brooke Maslen-Burke", position: "Events Director", image: "/execs/individual/brooke_head.webp", bio: "4th year Political Science student. Favourite sports: Basketball and Volleyball", linkedin: "https://www.linkedin.com/in/brooke-maslen-burke-7984a4379/" },
      { name: "Sabrina Cheng", position: "Events Director", image: "/execs/individual/sabrina_head.webp", bio: "3rd year Management student. Favourite sports: Dance and Taekwondo. Favourite athlete: Yuzuru Hanyu", linkedin: "https://www.linkedin.com/in/sabrinaa-cheng/" },
    ],
  },
  {
    name: "Education",
    image: "/execs/team/education2.webp",
    executives: [
      { name: "Emma Kajh", position: "VP of Education", image: "/execs/individual/emma_head.webp", bio: "3rd year BBA student specializing in Management and International Business. Favourite sport: Soccer", linkedin: "https://www.linkedin.com/in/emmakajh/" },
      { name: "Mohamed Brahimi", position: "Education & Web Coordinator", image: "/execs/individual/mohamed_head.webp", bio: "2nd year Computer Science and Statistics student. Favourite sport: Soccer. Favourite team: Toronto FC", linkedin: "https://www.linkedin.com/in/mohbrahimi/" },
      { name: "Aiden Loh", position: "Education Coordinator", image: "/execs/individual/aiden_head.webp", bio: "3nd year Management student specializing in Accounting. Favourite sports: Basketball and football. Favourite team: Toronto Raptors", linkedin: "https://www.linkedin.com/in/aiden-loh/" },
      { name: "Noah Payne", position: "Research Coordinator", image: "/execs/individual/noah_head.webp", bio: "2nd year Business Administration student. Favourite team: Real Madrid", linkedin: "https://www.linkedin.com/in/noahpayne07/" },
    ],
  },
];

export default function About() {
  return (
    <main className="min-h-screen">

      <Navbar />

      <AboutHero />

      <h2 className="mt-12 flex justify-center text-3xl font-bold">Meet the Executives</h2>

      <ExecutiveDepartments departments={departments} />

      <Footer />
    </main>
  );
}
