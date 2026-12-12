'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  ['The Latest', '/#latest'],
  ['Audio Archive', '/#archive'],
  ['The Hosts', '/#hosts'],
  ['Be a Guest', '/#pitch'],
  ['Media', '/#shorts'],
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu" role="dialog" aria-label="Navigation menu">
        <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>

      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="mainNav">
        <div className="nav-brand">
          <a href="/" className="wordmark"><img src="/assets/logo.webp" alt="Devs:AfterDark" className="wordmark-img" /></a>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="/#latest">The Latest</a>
          <a href="/#archive">Audio Archive</a>
          <a href="/#hosts">The Hosts</a>
          <a href="/#pitch">Be a Guest</a>
          <a href="/#shorts">Media</a>
        </nav>
        <div className="nav-cta">
          <a href="https://join.slack.com/t/devsafterdark/shared_invite/zt-4hllwk6wk-mESYlS9WrnmcFudoCSRpEw" target="_blank" rel="noopener noreferrer" className="btn btn-ghost hide-sm" style={{display:'inline-flex',alignItems:'center',gap:'6px'}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/></svg>
            <span className="btn-label">Slack</span>
          </a>
          <a href="https://www.youtube.com/@devsafterdark" target="_blank" rel="noopener noreferrer" className="btn btn-ghost hide-sm" style={{display:'inline-flex',alignItems:'center',gap:'6px'}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z"/></svg>
            <span className="btn-label">Watch</span>
          </a>
          {/* <button className="btn">Subscribe</button> */}
          <button className="hamburger" id="hamburgerBtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
    </>
  );
}
