import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import FluxLines from './components/FluxLines';
import { Keyboard3D } from './components/InteractiveKeyboard';
import FlexCarousel from './components/FlexCarousel';
import BounceCards from './components/BounceCards';

const SKILL_DESCRIPTIONS = {
  javascript: 'Bahasa utama untuk membangun interaksi web dan logika aplikasi.',
  python: 'Digunakan untuk scripting, otomasi, dan eksplorasi data.',
  dart: 'Bahasa pemrograman yang digunakan untuk membangun aplikasi Flutter.',
  html5: 'Menyusun struktur konten dan elemen semantik pada halaman web.',
  css3: 'Membuat tampilan responsif, animasi, dan sistem layout antarmuka.',
  react: 'Membangun antarmuka web dari komponen yang dapat digunakan kembali.',
  express: 'Membuat API dan layanan backend dengan Node.js.',
  flutter: 'Membangun aplikasi mobile lintas platform dari satu basis kode.',
  nodejs: 'Menjalankan JavaScript di sisi server untuk aplikasi dan API.',
  fastapi: 'Membangun API Python yang cepat dengan validasi data terstruktur.',
  postgresql: 'Mengelola data relasional menggunakan PostgreSQL.',
  mysql: 'Menyimpan dan mengelola data aplikasi dengan basis data MySQL.',
  supabase: 'Menggunakan layanan backend, autentikasi, dan database berbasis PostgreSQL.',
  git: 'Melacak perubahan kode dan mengelola alur kerja pengembangan.',
  github: 'Menyimpan repositori dan berkolaborasi dalam pengembangan software.',
  vscode: 'Editor utama untuk menulis dan mengelola kode.',
  colab: 'Menjalankan notebook Python dan eksperimen data di cloud.',
  gemini: 'Mengeksplorasi AI generatif untuk membantu riset dan produktivitas.',
  chatgpt: 'Memanfaatkan AI untuk eksplorasi ide, pemecahan masalah, dan coding.',
  claude: 'Memanfaatkan AI untuk membantu analisis dan alur kerja coding.',
};

const PROJECTS = [
  {
    src: '/projects/BotCliper.png',
    alt: 'Tampilan Auto Clipper AI di Telegram',
    title: 'Auto Clipper AI',
    subtitle: 'Bot Telegram berbasis AI',
    category: 'Otomatisasi AI',
    description: 'Bot Telegram berbasis AI untuk menganalisis hook dan konten video viral.',
    cvDescription: 'Developed a Telegram AI bot that analyzes video hooks and viral content to support short-form content creation.',
  },
  {
    src: '/projects/BukuTamuDigital.png',
    alt: 'Tampilan aplikasi Buku Tamu Digital Modern',
    title: 'Buku Tamu Digital Modern',
    subtitle: 'PT. LSKK · Magang',
    category: 'Proyek Unggulan',
    description: 'Platform pengelolaan tamu terpusat dengan pemisahan data untuk berbagai organisasi.',
    cvDescription: 'Designed and developed a centralized guest management platform with data isolation for multiple organizations.',
    repository: 'https://github.com/ajuy666/Buku-tamu-digital',
    technologies: ['React', 'Node.js', 'Supabase', 'Tailwind'],
  },
  {
    src: '/projects/KlasStruk.png',
    alt: 'Tampilan aplikasi KlasStruk untuk inventaris dan analisis struk',
    title: 'KlasStruk',
    subtitle: 'Aplikasi Bisnis Seluler',
    category: 'Aplikasi Seluler',
    description: 'Aplikasi bisnis untuk mencatat stok, memindai struk, dan merangkum pengeluaran usaha.',
    cvDescription: 'Built a mobile business application for inventory tracking, receipt scanning, and expense summaries.',
    repository: 'https://github.com/ajuy666/klasStruk',
  },
  {
    src: '/projects/Nusantara%20AI.png',
    alt: 'Tampilan aplikasi AudioNusantara AI',
    title: 'AudioNusantara AI',
    subtitle: 'Studio Suara AI Bahasa Indonesia',
    category: 'Kecerdasan Buatan',
    description: 'Studio sintesis suara Bahasa Indonesia dengan pilihan emosi dan logat, didukung Gemini.',
    cvDescription: 'Created an Indonesian text-to-speech studio with selectable emotions and accents, powered by Gemini.',
  },
];

const GALLERY_IMAGES = Array.from({ length: 8 }, (_, index) => ({
  src: `/galery${index === 0 ? '' : index + 1}.jpeg`,
  alt: `Foto galeri ${index + 1}`,
}));

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeNav, setActiveNav] = useState('home');
  const navMenuRef = useRef(null);
  const [darkMode, setDarkMode] = useState(true);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [contactFields, setContactFields] = useState({ name: '', email: '', message: '' });
  const [commentFields, setCommentFields] = useState({ name: '', message: '' });
  const [commentPhoto, setCommentPhoto] = useState('');
  const [comments, setComments] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem('portfolio-comments') || '[]');
    } catch {
      return [];
    }
  });
  const layoutOffsetsRef = useRef({
    keyboard: { x: 0, y: 0, rotation: 0 },
    mascot: { x: 11, y: 4, rotation: -5 },
  });
  const wheelAnimationLocked = useRef(true);
  const wheelAnimationProgress = useRef(0);
  const wheelAnimationTarget = useRef(0);

  const words = ["Software Engineer", "Fullstack Developer", "Web Developer"];

  useEffect(() => {
    if (currentPage !== 'home') return; 
    let timer = setTimeout(() => {
      handleTyping();
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return undefined;
    const gate = document.querySelector('.hero-section');
    if (!gate) return undefined;

    const applyProgress = (overallProgress) => {
      const gateProgress = Math.max(0, Math.min(1, overallProgress / .55));
      const sceneProgress = Math.max(0, Math.min(1, (overallProgress - .55) / .45));
      gate.style.setProperty('--gate-scale', (1 + gateProgress * 2.15).toFixed(3));
      gate.style.setProperty('--gate-opacity', (1 - gateProgress).toFixed(3));
      gate.style.setProperty('--scene-scale', (1 + sceneProgress * .18).toFixed(3));
      gate.style.setProperty('--sky-shift', `${sceneProgress * 42}px`);
      gate.style.setProperty('--sun-shift', `${sceneProgress * 68}px`);
      gate.style.setProperty('--city-shift', `${sceneProgress * 116}px`);
      gate.style.setProperty('--palms-shift', `${sceneProgress * 174}px`);
      gate.style.setProperty('--pier-shift', `${sceneProgress * 230}px`);
      gate.style.setProperty('--person-shift', `${sceneProgress * 142}px`);
    };

    let animationFrame = 0;
    const getProgressFromPage = () => {
      const travel = Math.max(gate.offsetHeight - window.innerHeight, 1);
      return Math.max(0, Math.min(1, -gate.getBoundingClientRect().top / travel));
    };

    const updateParallax = () => {
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
      if (wheelAnimationLocked.current && window.scrollY <= 1) {
        applyProgress(wheelAnimationProgress.current);
        return;
      }
      const progress = getProgressFromPage();
      applyProgress(progress);
      wheelAnimationProgress.current = progress;
      wheelAnimationTarget.current = progress;
      if (progress === 0) wheelAnimationLocked.current = true;
    };

    const animateWheelProgress = () => {
      const current = wheelAnimationProgress.current;
      const target = wheelAnimationTarget.current;
      const next = Math.abs(target - current) < .001 ? target : current + (target - current) * .14;
      wheelAnimationProgress.current = next;
      applyProgress(next);

      if (target >= 1 && next >= .999) {
        wheelAnimationProgress.current = 1;
        wheelAnimationTarget.current = 1;
        applyProgress(1);
        wheelAnimationLocked.current = false;
        const travel = Math.max(gate.offsetHeight - window.innerHeight, 1);
        window.scrollTo(0, Math.max(0, travel - 4));
        animationFrame = 0;
        return;
      }

      if (Math.abs(wheelAnimationTarget.current - wheelAnimationProgress.current) >= .001) {
        animationFrame = window.requestAnimationFrame(animateWheelProgress);
      } else {
        animationFrame = 0;
      }
    };

    const onWheel = (event) => {
      if (!wheelAnimationLocked.current || window.scrollY > 1) return;
      const delta = event.deltaY;
      if (delta < 0 && wheelAnimationTarget.current <= 0) return;
      if (delta === 0) return;
      event.preventDefault();
      const travel = Math.max(gate.offsetHeight - window.innerHeight, 1);
      wheelAnimationTarget.current = Math.max(0, Math.min(1, wheelAnimationTarget.current + delta / travel));
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateWheelProgress);
    };

    updateParallax();
    window.addEventListener('scroll', updateParallax, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('scroll', updateParallax);
      window.removeEventListener('wheel', onWheel);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [currentPage]);

  useEffect(() => {
    const menu = navMenuRef.current;
    if (!menu) return undefined;
    const moveIndicator = () => {
      const activeItem = menu.querySelector(`[data-nav-id="${activeNav}"]`);
      if (!activeItem) return;
      menu.style.setProperty('--indicator-x', `${activeItem.offsetLeft}px`);
      menu.style.setProperty('--indicator-width', `${activeItem.offsetWidth}px`);
    };
    moveIndicator();
    window.addEventListener('resize', moveIndicator);
    return () => window.removeEventListener('resize', moveIndicator);
  }, [activeNav, currentPage]);

  useEffect(() => {
    if (currentPage !== 'home' || !('IntersectionObserver' in window)) return undefined;
    const observedSections = [
      ['home', document.querySelector('.hero-section')],
      ['about', document.querySelector('#about')],
      ['about', document.querySelector('#skills')],
      ['portfolio', document.querySelector('#portfolio')],
      ['contact', document.querySelector('#contact')],
    ].filter(([, section]) => section);
    const sectionIds = new Map(observedSections.map(([id, section]) => [section, id]));
    const observer = new IntersectionObserver((entries) => {
      const focused = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];
      if (focused) setActiveNav(sectionIds.get(focused.target));
    }, { rootMargin: '-44% 0px -44% 0px', threshold: 0 });

    observedSections.forEach(([, section]) => observer.observe(section));
    return () => observer.disconnect();
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return undefined;
    const targets = document.querySelectorAll('[data-scroll-reveal]');
    if (!targets.length) return undefined;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduceMotion) {
      targets.forEach((target) => target.setAttribute('data-revealed', 'true'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.setAttribute('data-revealed', entry.isIntersecting ? 'true' : 'false');
      });
    }, { rootMargin: '-8% 0px -10% 0px', threshold: 0.04 });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return undefined;
    const stage = document.querySelector('.skills-keyboard-stage');
    const keyboard = stage?.querySelector('.skills-keyboard-flight');
    const mascot = stage?.querySelector('.skills-keyboard-mascot');
    const portfolio = document.querySelector('#portfolio');
    const contact = document.querySelector('#contact');
    if (!stage || !keyboard || !mascot || !portfolio || !contact) return undefined;

    let frame = 0;
    const resetKeyboard = () => {
      ['position', 'left', 'top', 'width', 'height', 'zIndex', 'transform', 'transformOrigin', 'opacity', 'pointerEvents']
        .forEach((property) => { keyboard.style[property] = ''; });
      keyboard.style.removeProperty('--contact-exit');
      ['position', 'left', 'top', 'width', 'height', 'zIndex', 'transform', 'transformOrigin', 'opacity']
        .forEach((property) => { mascot.style[property] = ''; });
    };

    const updateFlight = () => {
      frame = 0;
      const stageRect = stage.getBoundingClientRect();
      const stageTop = stageRect.top + window.scrollY;
      const portfolioTop = portfolio.getBoundingClientRect().top + window.scrollY;
      const contactHeading = contact.querySelector('.contact-page-title');
      const contactHeadingTop = contactHeading?.getBoundingClientRect().top ?? contact.getBoundingClientRect().top;
      const start = stageTop - window.innerHeight * .12;
      let travelEnd = portfolioTop - window.innerHeight * .48;
      if (travelEnd <= start + 1) travelEnd = start + Math.max(260, window.innerHeight * .3);
      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / (travelEnd - start)));

      if (progress <= 0) {
        resetKeyboard();
        return;
      }

      const width = stage.clientWidth;
      const height = stage.clientHeight;
      const mascotWidth = width * .5;
      const mascotHeight = mascotWidth * .633;
      const eased = progress * progress * (3 - 2 * progress);
      const contactProgress = Math.max(0, Math.min(1, (window.innerHeight * .95 - contactHeadingTop) / (window.innerHeight * .6)));
      const contactEase = contactProgress * contactProgress * (3 - 2 * contactProgress);
      const scale = 1 - eased * .34 - contactEase * .08;
      const startLeft = stageRect.left;
      const startTop = stageTop - start;
      const targetLeft = window.innerWidth * .78 - width * .5;
      const contactTargetLeft = window.innerWidth * .84 - width * .5;
      const targetTop = window.innerHeight * .46 - height * .5;
      const contactTargetTop = window.innerHeight * .53 - height * .5;
      const keyExitProgress = Math.max(0, Math.min(1, contactProgress));
      keyboard.style.setProperty('--contact-exit', String(keyExitProgress));
      const fadeProgress = Math.max(0, Math.min(1, (contactProgress - .82) / .18));
      const fade = 1 - fadeProgress * fadeProgress * (3 - 2 * fadeProgress);

      const layout = layoutOffsetsRef.current;
      const keyboardOffset = layout.keyboard || { x: 0, y: 0 };
      const mascotOffset = layout.mascot || { x: 0, y: 0 };
      const keyboardLeft = startLeft + (targetLeft - startLeft) * eased + (contactTargetLeft - targetLeft) * contactEase + keyboardOffset.x;
      const keyboardTop = startTop + (targetTop - startTop) * eased + (contactTargetTop - targetTop) * contactEase + keyboardOffset.y;

      Object.assign(keyboard.style, {
        position: 'fixed',
        left: `${keyboardLeft}px`,
        top: `${keyboardTop}px`,
        width: `${width}px`,
        height: `${height}px`,
        zIndex: progress > .5 ? '2' : '30',
        transformOrigin: 'center center',
        transform: `scale(${scale}) rotate(${eased * 12 + contactEase * 10 + (Number(keyboardOffset.rotation) || 0)}deg)`,
        opacity: String(fade),
        pointerEvents: fade < .1 ? 'none' : 'auto',
      });

      const mascotLeft = keyboardLeft + width * .57 - mascotWidth * .5 + mascotOffset.x;
      const mascotTop = keyboardTop + height * .27 - mascotHeight * .5 + mascotOffset.y;
      const mascotRevealProgress = Math.max(0, Math.min(1, (progress - .72) / .28));
      const mascotReveal = mascotRevealProgress * mascotRevealProgress * (3 - 2 * mascotRevealProgress);
      const mascotExit = Math.max(0, Math.min(1, (contactProgress - .5) / .45));
      Object.assign(mascot.style, {
        position: 'fixed',
        left: `${mascotLeft}px`,
        top: `${mascotTop}px`,
        width: `${mascotWidth}px`,
        height: `${mascotHeight}px`,
        zIndex: progress > .5 ? '3' : '31',
        transformOrigin: 'center center',
        transform: `scale(${scale}) rotate(${eased * 12 + contactEase * 10 + (Number(mascotOffset.rotation) || 0)}deg)`,
        opacity: String(fade * mascotReveal * (1 - mascotExit)),
      });
    };

    const requestFlightUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateFlight);
    };
    requestFlightUpdate();
    window.addEventListener('scroll', requestFlightUpdate, { passive: true });
    window.addEventListener('resize', requestFlightUpdate);
    return () => {
      window.removeEventListener('scroll', requestFlightUpdate);
      window.removeEventListener('resize', requestFlightUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      resetKeyboard();
    };
  }, [currentPage]);

  const handleTyping = () => {
    const i = loopNum % words.length;
    const fullWord = words[i];

    if (!isDeleting) {
      setText(fullWord.substring(0, text.length + 1));
      if (text === fullWord) {
        setTypingSpeed(2000); 
        setIsDeleting(true);
      } else {
        setTypingSpeed(100);
      }
    } else {
      setText(fullWord.substring(0, text.length - 1));
      if (text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      } else {
        setTypingSpeed(50);
      }
    }
  };

  const moveAboutSpotlight = (event) => {
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    frame.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    frame.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
    frame.dataset.revealing = 'true';
  };

  const clearAboutSpotlight = (event) => {
    event.currentTarget.dataset.revealing = 'false';
  };

  const sendContactMessage = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Pesan portofolio dari ${contactFields.name}`);
    const body = encodeURIComponent(`Nama: ${contactFields.name}\nEmail: ${contactFields.email}\n\n${contactFields.message}`);
    window.open(`mailto:azharhavis03@gmail.com?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
  };

  const addComment = (event) => {
    event.preventDefault();
    const comment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: commentFields.name.trim() || 'Anonim',
      message: commentFields.message.trim(),
      photo: commentPhoto,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
    if (!comment.message) return;
    const updated = [comment, ...comments];
    setComments(updated);
    try {
      window.localStorage.setItem('portfolio-comments', JSON.stringify(updated.map(({ photo, ...saved }) => saved)));
    } catch { /* Comments remain available for this session if storage is full. */ }
    setCommentFields({ name: '', message: '' });
    setCommentPhoto('');
  };

  const chooseCommentPhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => setCommentPhoto(String(reader.result || ''));
    reader.readAsDataURL(file);
  };

  // Ikon SVG Sosial Media untuk Halaman Utama
  const githubIcon = <svg className="svg-icon" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>;
  const linkedinIcon = <svg className="svg-icon" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
  const instagramIcon = <svg className="svg-icon" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>;
  const emailIcon = <svg className="svg-icon" viewBox="0 0 24 24"><path d="M12 12.713l-11.985-7.99c.045-.294.135-.572.272-.823l11.713 7.808 11.713-7.808c.137.251.227.529.272.823l-11.985 7.99zm-12 1.287v7c0 1.104.896 2 2 2h20c1.104 0 2-.896 2-2v-7l-12 8-12-8z"/></svg>;

  return (
    /* DIPASANG PENGIKAT KELAS PEMBUNGKUS DAN INLINE STYLE FULL SCREEN BERIKUT */
    <div className={`theme-wrapper ${darkMode ? "dark-theme" : "light-theme"}`} style={{ width: '100%', minHeight: '100vh', margin: 0, padding: 0 }}>
      {/* Top Bar Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-menu" ref={navMenuRef}>
            <span className="nav-active-indicator" aria-hidden="true" />
            <button data-nav-id="home" onClick={() => { setCurrentPage('home'); setActiveNav('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`nav-btn-link ${activeNav === 'home' ? 'active' : ''}`}>
              Home
            </button>
            {currentPage === 'home' && (
              <>
                <a data-nav-id="about" href="#about" onClick={() => setActiveNav('about')} className={`nav-link ${activeNav === 'about' ? 'active' : ''}`}>About</a>
                <a data-nav-id="portfolio" href="#portfolio" onClick={() => setActiveNav('portfolio')} className={`nav-link ${activeNav === 'portfolio' ? 'active' : ''}`}>Projects</a>
                <a data-nav-id="contact" href="#contact" onClick={() => setActiveNav('contact')} className={`nav-link ${activeNav === 'contact' ? 'active' : ''}`}>Contact</a>
              </>
            )}
            {currentPage === 'cv' && (
              <>
                <a data-nav-id="cv-summary" href="#cv-summary" onClick={() => setActiveNav('cv-summary')} className={`nav-link ${activeNav === 'cv-summary' ? 'active' : ''}`}>CV</a>
                <a data-nav-id="cv-gallery" href="#cv-gallery" onClick={() => setActiveNav('cv-gallery')} className={`nav-link ${activeNav === 'cv-gallery' ? 'active' : ''}`}>Gallery</a>
              </>
            )}
          </div>
          <button onClick={() => setDarkMode(!darkMode)} className="toggle-btn">
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </nav>

      {/* MAIN PORTFOLIO PAGE */}
      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
          <header className="hero-section">
            <div className="hero-stage">
              <div className="parallax-scene" aria-hidden="true">
                <img className="scene-layer scene-sky" src="/1.png" alt="" />
                <img className="scene-layer scene-sun" src="/2.png" alt="" />
                <img className="scene-layer scene-city" src="/3.png" alt="" />
                <img className="scene-layer scene-palms" src="/4-palm-solid.png" alt="" />
                <img className="scene-layer scene-pier" src="/5.png" alt="" />
                <img className="scene-layer scene-person" src="/6.png" alt="" />
              </div>
              <img className="gate-mask" src="/awalan.png" alt="" aria-hidden="true" />
            </div>
          </header>

          <div className="flux-lines-background">
            <FluxLines
              className="flux-lines-stage"
              style={{ width: '100%', height: '100%' }}
              colors={["#ffffff", "#ffffff", "#ffffff"]}
              glow={2}
              rimWidth={0.2}
              lineWidth={1}
              flowDirection="down"
              mouseInteraction
              clickSwirl
              speed={0.24}
              scale={1.6}
              turbulence={1}
              fluidity={0.1}
              sharpness={2.5}
              shimmer={1.5}
              mouseStrength={1}
              mouseRadius={0.35}
              dpr={0.75}
              intro
              lightMode={false}
            />
            <div className="flux-lines-content">
          {/* About Me */}
          <div className="about-heading" data-scroll-reveal data-revealed="false">
            <h2 className="about-section-title">About Me</h2>
          </div>
          <section id="about" data-scroll-reveal data-revealed="false" className="container section parallax-section about-section">
            <div className="about-intro">
              <div className="about-name">
                <span>Hi, I'm</span>
                <h2>Azhar<br />Havis</h2>
              </div>
              <button onClick={() => { setCurrentPage('cv'); setActiveNav('cv-summary'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="about-cta">
                <span aria-hidden="true">▤</span> Portfolio
              </button>
            </div>
            <div className="about-visual" aria-label="Potret Azhar Havis dengan efek spotlight">
              <div className="about-glow" />
              <div className="about-illustration-frame" onPointerEnter={moveAboutSpotlight} onPointerMove={moveAboutSpotlight} onPointerLeave={clearAboutSpotlight}>
                <img src="/aboutme%201.png" alt="Foto Azhar Havis" className="about-illustration" />
                <img src="/aboutme%202.png" alt="" className="about-reveal-photo" />
                <span className="about-spotlight-ring" aria-hidden="true" />
              </div>
            </div>
            <div className="about-copy">
              <p className="about-text">
                Saya adalah Pengembang Fullstack adaptif dengan dasar yang kuat dalam rekayasa perangkat lunak web dan seluler. Saya senang mengubah gagasan kompleks menjadi produk digital yang bermanfaat, mulai dari platform multi-tenant hingga aplikasi yang terhubung ke cloud.
              </p>
              <p className="about-text about-secondary">
                Saya mengutamakan arsitektur yang matang, pengalaman pengguna yang jelas, dan performa yang andal. Saya terus belajar, berkarya, dan mencari cara yang lebih baik untuk menyelesaikan masalah nyata dengan teknologi.
              </p>
              <a href="#portfolio" className="about-cta"><span aria-hidden="true">‹›</span> View Projects</a>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="container section parallax-section">
            <div className="section-header">
              <h2>Skills & Core Competencies</h2>
            </div>

            <div className="skills-interactive-demo">
              <div className="skills-keyboard-stage">
                <Keyboard3D
                  className="skills-keyboard-flight"
                  onKeyHover={setSelectedSkill}
                  onKeyPress={setSelectedSkill}
                />
                <img className="skills-keyboard-mascot" src="/maskot.gif" alt="" aria-hidden="true" />
                <div className="skills-interactive-copy" aria-live="polite" aria-atomic="true">
                  {selectedSkill ? (
                    <>
                      <span className="keyboard-hint">{({ Language: 'Bahasa Pemrograman', Markup: 'Markup', Styling: 'Tampilan', Framework: 'Framework', Backend: 'Backend', Runtime: 'Runtime', Database: 'Basis Data', Tool: 'Alat', 'AI Tool': 'Alat AI', AI: 'Kecerdasan Buatan' })[selectedSkill.category] || selectedSkill.category} · {selectedSkill.key}</span>
                      <h3>{selectedSkill.name}</h3>
                      <p>{SKILL_DESCRIPTIONS[selectedSkill.id] || 'Keahlian yang digunakan dalam proses pengembangan aplikasi.'}</p>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
            
          </section>

          {/* Projects */}
          <section id="portfolio" data-scroll-reveal data-revealed="false" className="container section parallax-section">
            <div className="section-header">
              <h2>Featured Projects</h2>
            </div>
            
            <div className="projects-list">
              <FlexCarousel items={PROJECTS} preset="liquid" intro="rise" cardHeight={0.5} gap={12} squeeze={0.2} focusOnClick captions fit="natural" radius={0} lensWidth={0.74} lensHeight={1.18} tilt={62} roundness={1} bend={0.34} reach={0.38} curl="twist" dispersion={0.45} liquid={0} followCursor={false} autoplay={false} interval={4} captureWheel />
            </div>
          </section>

          <section id="contact" data-scroll-reveal data-revealed="false" className="container section parallax-section contact-section">
            <h2 className="contact-page-title">Contact Me</h2>
            <div className="contact-layout">
              <aside className="contact-left-column">
                <form className="contact-panel contact-message-panel" onSubmit={sendContactMessage}>
                  <h3>Contact</h3>
                  <p>Ada yang mau didiskusikan? Langsung kirim pesan aja ya.!</p>
                  <label className="contact-field">
                    <span>Nama</span>
                    <input required value={contactFields.name} onChange={(event) => setContactFields({ ...contactFields, name: event.target.value })} placeholder="Nama Anda" />
                  </label>
                  <label className="contact-field">
                    <span>Email</span>
                    <input required type="email" value={contactFields.email} onChange={(event) => setContactFields({ ...contactFields, email: event.target.value })} placeholder="Email Anda" />
                  </label>
                  <label className="contact-field">
                    <span>Pesan</span>
                    <textarea required rows="4" value={contactFields.message} onChange={(event) => setContactFields({ ...contactFields, message: event.target.value })} placeholder="Pesan Anda" />
                  </label>
                  <button className="contact-submit" type="submit"><span aria-hidden="true">➤</span> Kirim Pesan</button>
                </form>

                <div className="contact-panel contact-find-panel">
                  <h3>Find Me</h3>
                  <a href="https://www.linkedin.com/in/if-azhar-havis-78a5b23a0/" target="_blank" rel="noopener noreferrer"><span className="contact-social-icon linkedin">in</span><span><b>Mari Terhubung</b><small>di LinkedIn</small></span><span className="contact-external">↗</span></a>
                  <a href="https://www.instagram.com/azharhv?igsh=ZjhhdmQ1dGJuemdw" target="_blank" rel="noopener noreferrer"><span className="contact-social-icon instagram">◎</span><span><b>Instagram</b><small>@azharhv</small></span><span className="contact-external">↗</span></a>
                  <a href="https://github.com/ajuy666" target="_blank" rel="noopener noreferrer"><span className="contact-social-icon github">{githubIcon}</span><span><b>GitHub</b><small>@ajuy666</small></span><span className="contact-external">↗</span></a>
                  <img className="contact-find-photo" src="/foto-profil.png" alt="Azhar Havis" />
                </div>
              </aside>

              <div className="contact-right-column">
                <section className="contact-panel comment-panel">
                  <header className="comment-panel-heading">
                    <span aria-hidden="true">◌</span>
                    <h3>Tulis Komentar</h3>
                  </header>
                  <form onSubmit={addComment} className="comment-form">
                    <label className="comment-field"><span>Nama</span><input value={commentFields.name} onChange={(event) => setCommentFields({ ...commentFields, name: event.target.value })} placeholder="Masukkan nama kamu" /></label>
                    <label className="comment-field"><span>Komentar</span><textarea required rows="4" value={commentFields.message} onChange={(event) => setCommentFields({ ...commentFields, message: event.target.value })} placeholder="Tulis komentar kamu di sini..." /></label>
                    <label className="comment-photo-upload">
                      <span>Foto Profil <small>(opsional)</small></span>
                      <span className="comment-file-picker">{commentPhoto ? 'Foto terpilih ✓' : '＋ Pilih Foto Profil'}</span>
                      <input type="file" accept="image/*" onChange={chooseCommentPhoto} />
                      <small>Maksimal ukuran: 5MB</small>
                    </label>
                    <button type="submit" className="contact-submit comment-submit"><span aria-hidden="true">➤</span> Kirim Komentar</button>
                  </form>
                </section>

                <section className="contact-panel comments-list-panel">
                  <header className="comment-panel-heading comments-list-heading">
                    <span aria-hidden="true">◌</span>
                    <h3>Komentar <b>({comments.length})</b></h3>
                  </header>
                  {comments.length ? (
                    <div className="comments-list">
                      {comments.map((comment) => (
                        <article className="comment-entry" key={comment.id}>
                          {comment.photo ? <img src={comment.photo} alt="" /> : <span className="comment-avatar" aria-hidden="true">◉</span>}
                          <div><b>{comment.name}</b><p>{comment.message}</p></div>
                          <time>{comment.date}</time>
                        </article>
                      ))}
                    </div>
                  ) : <p className="comments-empty">Belum ada komentar. Jadilah yang pertama menyapa!</p>}
                </section>
              </div>
            </div>
          </section>
          <footer className="footer">
            <div className="container">
              <p>Dirancang dan dikembangkan oleh Azhar Havis &copy; 2026</p>
            </div>
          </footer>
            </div>
          </div>
        </>
      )}

      {/* CV / RESUME PAGE */}
      {currentPage === 'cv' && (
        <div className="flux-lines-background cv-flux-background">
          <FluxLines
            className="flux-lines-stage"
            style={{ width: '100%', height: '100%' }}
            colors={["#ffffff", "#ffffff", "#ffffff"]}
            glow={2}
            rimWidth={0.2}
            lineWidth={1}
            flowDirection="down"
            mouseInteraction
            clickSwirl
            speed={0.24}
            scale={1.6}
            turbulence={1}
            fluidity={0.1}
            sharpness={2.5}
            shimmer={1.5}
            mouseStrength={1}
            mouseRadius={0.35}
            dpr={0.75}
            intro
            lightMode={false}
          />
          <div className="flux-lines-content">
        <div className="container cv-page-container">
          <div className="cv-header-action">
            <button onClick={() => window.print()} className="btn-premium print-btn">
              Print / Save as PDF 📄
            </button>
          </div>
          
          <div className="cv-paper">
            <div className="cv-top">
              <div className="cv-photo-side">
                <img src="/aboutme%201.png" alt="Azhar Havis" className="cv-avatar" />
              </div>
              <div className="cv-info-side">
                <h1>AZHAR HAVIS</h1>
                <h3>Software Engineer / Fullstack Developer</h3>
                <p className="cv-meta">📍 West Java, Indonesia | 📞 0812-9740-5477 | ✉️ azharhavis02@gmail.com</p>
              </div>
            </div>

            <hr className="cv-divider" />

            <div className="cv-section" id="cv-summary">
              <h3>Professional Summary</h3>
              <p className="justify-text">Highly motivated and adaptive Fullstack Developer with a robust framework foundation in web and mobile applications engineering. Competent in building enterprise Multi-Tenant system architectures, cloud-native storage integrations (Supabase/PostgreSQL), and high-availability operational digital portals.</p>
            </div>

            <div className="cv-section" id="cv-education">
              <h3>Education</h3>
              <div className="cv-item">
                <div className="cv-item-title">
                  <strong>Informatics Engineering</strong>
                  <span>Graduated 2026</span>
                </div>
                <p>Universitas Kebangsaan Republik Indonesia</p>
              </div>
              <div className="cv-item" style={{ marginTop: '16px' }}>
                <div className="cv-item-title">
                  <strong>Social Sciences</strong>
                  <span>Graduated 2022</span>
                </div>
                <p>SMAN 1 Ciparay</p>
              </div>
            </div>

            <div className="cv-section" id="cv-experience">
              <h3>Professional Experience</h3>
              
              <div className="cv-item">
                <div className="cv-item-title">
                  <strong>Software Engineer at PT. LSKK (2025)</strong>
                </div>
                <ul className="justify-text">
                  <li>Spearheaded the design phase and end-to-end development of the Multi-Tenant Digital Guest Book architecture.</li>
                  <li>Engineered clean front-end and secure back-end application features using cutting-edge stacks to boost database optimization.</li>
                </ul>
              </div>

              <div className="cv-item" style={{ marginTop: '20px' }}>
                <div className="cv-item-title">
                  <strong>Part Time Casual at Bandung X Beauty (2024)</strong>
                </div>
                <ul className="justify-text">
                  <li>Managed commercial stand operations, handled technical guest relations, and maintained smooth booth coordination during public hours.</li>
                </ul>
              </div>

              <div className="cv-item" style={{ marginTop: '20px' }}>
                <div className="cv-item-title">
                  <strong>Part Time Casual at GH Universal Hotel (2022)</strong>
                </div>
                <ul className="justify-text">
                  <li>Assisted culinary chefs with professional kitchen production flows inside a high-volume hotel network.</li>
                  <li>Supervised designated catering stations to ensure top-tier customer hospitality services for hotel visitors.</li>
                </ul>
              </div>
            </div>

            <div className="cv-section" id="cv-projects">
              <h3>Independent Projects</h3>
              {PROJECTS.map((project) => (
                <div className="cv-item" key={project.title} style={{ marginTop: '20px' }}>
                  <div className="cv-item-title">
                    <strong>{project.title} ({project.category})</strong>
                  </div>
                  <ul className="justify-text">
                    <li>{project.cvDescription}</li>
                  </ul>
                  {project.repository && (
                    <a className="cv-link-inline" href={project.repository} target="_blank" rel="noopener noreferrer">
                      View GitHub Repository ↗
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="cv-section" id="cv-certifications">
              <h3>Certifications & Credentials</h3>
              <div className="cv-item">
                <ul className="justify-text" style={{ paddingLeft: '20px' }}>
                  <li style={{ marginBottom: '8px' }}>
                    <strong>The Bits and Bytes of Computer Networking</strong> – Google 
                    {" – "}<a href="https://drive.google.com/file/d/1FKT8Vu2Jzpx3EG43T0yrswgQx7ds7Xsi/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cv-link-inline">Verify Credential ↗</a>
                  </li>
                  <li style={{ marginBottom: '8px' }}>
                    <strong>Webinar Evolusi UX Research</strong>
                    {" – "}<a href="https://drive.google.com/file/d/10Mv6J5Qdrkp-ZYMraOWRK3E0RkLaMsqI/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cv-link-inline">Verify Credential ↗</a>
                  </li>
                  <li style={{ marginBottom: '8px' }}>
                    <strong>Badan EKRAF Developer Day 2025</strong>
                    {" – "}<a href="https://drive.google.com/file/d/1YXGKtHR5WRm9ov-3_ImU6o2UBDXVVJ0U/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="cv-link-inline">Verify Credential ↗</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="cv-section">
              <h3>Technical Expertise</h3>
              <p className="justify-text"><strong>Programming Languages:</strong> JavaScript, Python, Dart</p>
              <p className="justify-text"><strong>Frameworks:</strong> React JS, Express JS, Flutter</p>
              <p className="justify-text"><strong>Databases & Environments:</strong> PostgreSQL, XAMPP (MySQL)</p>
              <p className="justify-text"><strong>Tools & Technologies:</strong> VS Code, Git, GitHub, Supabase, Google Colab, Microsoft Word, Microsoft Excel</p>
              <p className="justify-text"><strong>Core Engineering Concepts:</strong> MVC, SaaS, Multi-Tenant Architecture, RBAC, B2B</p>
            </div>

            <div className="cv-section">
              <h3>Soft Skills</h3>
              <p className="justify-text">Problem Solving, Logical Thinking, Time Management, Adaptability</p>
            </div>
          </div>
          <section id="cv-gallery" className="cv-gallery">
            <BounceCards
              className="cv-gallery-bounce"
              images={GALLERY_IMAGES}
              containerWidth="min(760px, 100%)"
              containerHeight={430}
              cardSize={200}
              spread={76}
              rotation={10}
              arc={0}
              pushDistance={160}
              hoverScale={1.06}
              bounciness={0.6}
              animationDelay={0.5}
              animationStagger={0.06}
              borderWidth={5}
              borderColor="#ffffff"
              radius={25}
              shadow
              enableHover
            />
          </section>
        </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {currentPage !== 'home' && (
        <footer className="footer">
          <div className="container">
            <p>Dirancang dan dikembangkan oleh Azhar Havis &copy; 2026</p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;
