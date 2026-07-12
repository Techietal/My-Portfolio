import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Publications from './components/Publications/Publications';
import Skills from './components/Skills/Skills';
import Achievements from './components/Achievements/Achievements';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import BackgroundFX from './components/BackgroundFX/BackgroundFX';
import { useSiteContent } from './hooks/useSiteContent';
import { useEffect } from 'react';
import './index.css';

function App() {
  const content = useSiteContent();
  const { settings } = content;

  useEffect(() => {
    const setMeta = (attribute, key, value) => {
      if (value == null) return;

      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute('content', value);
    };

    if (settings.siteTitle) {
      document.title = settings.siteTitle;
    }

    setMeta('name', 'description', settings.metaDescription);
    setMeta('property', 'og:title', settings.ogTitle || settings.siteTitle);
    setMeta('property', 'og:description', settings.ogDescription || settings.metaDescription);
    setMeta('property', 'twitter:title', settings.twitterTitle || settings.siteTitle);
    setMeta('property', 'twitter:description', settings.twitterDescription || settings.metaDescription);
  }, [settings]);

  return (
    <div className="app">
      <BackgroundFX />
      <Navbar settings={settings} />
      <main>
        <Hero settings={settings} />
        <About settings={settings} stats={content.stats} />
        <Experience experiences={content.experiences} title={settings.sectionTitles.experience} />
        <Projects projects={content.projects} title={settings.sectionTitles.projects} />
        <Publications publications={content.publications} settings={settings} title={settings.sectionTitles.publications} />
        <Skills skillGroups={content.skillGroups} title={settings.sectionTitles.skills} />
        <Achievements achievements={content.achievements} title={settings.sectionTitles.achievements} />
        <Contact settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
}

export default App;
