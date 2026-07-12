import { urlFor } from '../sanity/image';
import { getPortfolioContent } from '../sanity/queries';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const revalidate = 3600;

export default async function Home() {
  const content = await getPortfolioContent();
  if (!content?.settings) return null;
  const { settings } = content;
  const portraitUrl = urlFor(settings.portrait).width(440).height(440).fit('crop').url();
  return <div className="app">
    <Navbar settings={settings} socialLinks={content.socialLinks} />
    <main>
      <Hero settings={settings} />
      <About settings={settings} about={content.about} stats={content.stats} portraitUrl={portraitUrl} />
      <Experience experiences={content.experiences} section={settings.sectionTitles.experience} />
      <Projects projects={content.projects} section={settings.sectionTitles.projects} />
      <Publications publications={content.publications} settings={settings} section={settings.sectionTitles.publications} />
      <Skills skillGroups={content.skillGroups} section={settings.sectionTitles.skills} />
      <Achievements achievements={content.achievements} section={settings.sectionTitles.achievements} />
      <Contact contact={content.contact} socialLinks={content.socialLinks} section={settings.sectionTitles.contact} />
    </main>
    <Footer settings={settings} socialLinks={content.socialLinks} footer={content.footer} />
  </div>;
}
