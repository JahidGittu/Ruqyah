'use client'

import React, { useState, useRef, useEffect } from 'react';
import Logo from './Logo';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

type Language = {
  label: string;
  flag: string;
};

const languages: Language[] = [
  { label: 'English', flag: '/headerIcons/us.webp' },
  { label: 'Bangla', flag: '/headerIcons/bd.png' },
  { label: 'Hindi', flag: '/headerIcons/in.webp' },
];

function Navbar() {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<Language>(languages[0]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-background shadow-md sticky top-0 z-50 transition-colors">
      <div className="flex items-center">
        <Logo />
      </div>

      <nav className="flex items-center gap-4">
        {/* Search */}
        <div className="relative group">
          <button
            aria-label="Search"
            className="bg-secondary p-2 rounded-full hover:bg-secondary-light transition-colors"
          >
            <img src="/headerIcons/search.png" alt="Search" className="w-5 h-5" />
          </button>
          <span className="absolute left-1/2 transform -translate-x-1/2 top-full mt-1 px-2 py-1 text-xs rounded-md bg-black text-white dark:bg-white dark:text-black opacity-0 group-hover:opacity-100 transition-opacity">
            Search
          </span>
        </div>

        {/* Theme / Color Picker */}
        <div className="relative group">
          <button
            aria-label="Theme / Color Picker"
            className="bg-secondary p-2 rounded-full hover:bg-secondary-light transition-colors"
          >
            <img src="/headerIcons/color-swatch.png" alt="Color Swatch" className="w-5 h-5" />
          </button>
          <span className="absolute left-1/2 transform -translate-x-1/2 top-full mt-1 px-2 py-1 text-xs rounded-md bg-black text-white dark:bg-white dark:text-black opacity-0 group-hover:opacity-100 transition-opacity">
            Theme
          </span>
        </div>

        {/* Language Selector */}
        <div className="relative group" ref={dropdownRef}>
          <button
            aria-label="Select Language"
            onClick={() => setIsLangOpen(!isLangOpen)}
            className="bg-secondary p-2 rounded-2xl flex items-center gap-2 hover:bg-secondary-light transition-colors"
          >
            <img
              src={selectedLang.flag}
              alt={selectedLang.label}
              className="w-5 h-5 rounded-sm"
            />
            <span className="font-medium text-sm">{selectedLang.label}</span>
            <ChevronDown size={16} className={clsx('transition-transform', isLangOpen && 'rotate-180')} />
          </button>
          <span className="absolute left-1/2 transform -translate-x-1/2 top-full mt-1 px-2 py-1 text-xs rounded-md bg-black text-white dark:bg-white dark:text-black opacity-0 group-hover:opacity-100 transition-opacity">
            Language
          </span>

          {/* Dropdown Menu */}
          <ul
            className={clsx(
              'absolute right-0 mt-2 bg-card shadow-lg rounded-md py-2 min-w-[120px] overflow-hidden transition-all duration-300 ease-in-out',
              isLangOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            )}
          >
            {languages.map((lang) => (
              <li
                key={lang.label}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 hover:bg-background-tertiary cursor-pointer transition-colors',
                  lang.label === selectedLang.label && 'bg-background-tertiary'
                )}
                onClick={() => {
                  setSelectedLang(lang);
                  setIsLangOpen(false);
                }}
              >
                <img src={lang.flag} alt={lang.label} className="w-5 h-4 rounded-sm" />
                {lang.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Support Button */}
        <div className="relative group">
          <Link href="#">
            <button className="flex items-center gap-2 bg-primary text-card px-4 py-2 rounded-lg font-medium hover:bg-primary/80 transition-colors">
              Support Us
              <img src="/headerIcons/logo.png" alt="Logo" className="w-5 h-5" />
            </button>
          </Link>
          <span className="absolute left-1/2 transform -translate-x-1/2 top-full mt-1 px-2 py-1 text-xs rounded-md bg-black text-white dark:bg-white dark:text-black opacity-0 group-hover:opacity-100 transition-opacity">
            Support Us
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
