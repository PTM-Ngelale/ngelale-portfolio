'use client';
import { useEffect, useState } from 'react';
import About    from '../components/About';
import Contact  from '../components/Contact';
import Currently from '../components/Currently';
import Experience from '../components/Experience';
import Footer   from '../components/Footer';
import Header   from '../components/Header';
import Navbar   from '../components/Navbar';
import Services from '../components/Services';
import Work     from '../components/Work';
import CustomCursor from '../components/CustomCursor';

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (
      localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
  }, [isDarkMode]);

  return (
    <>
      <CustomCursor />
      <Navbar   isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Header   isDarkMode={isDarkMode} />
      <Currently />
      <About    isDarkMode={isDarkMode} />
      <Experience />
      <Work     isDarkMode={isDarkMode} />
      <Services isDarkMode={isDarkMode} />
      <Contact  isDarkMode={isDarkMode} />
      <Footer   isDarkMode={isDarkMode} />
    </>
  );
}
