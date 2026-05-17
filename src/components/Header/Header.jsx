import { useState } from 'react';

import styles from './Header.module.scss';
import { BsTwitterX, BsX } from 'react-icons/bs';
import { AiOutlineMenu } from 'react-icons/ai';

export default function Header({ onHeaderTextLinks }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.headerInner}>
          {/* Logo */}
          <div className={styles.logoContainer}>
            <a onClick={() => scrollToSection('hero')}>
              <img src='./images/logo-header.png'></img>
            </a>
          </div>

          <img
            src='/images/header-green-line.png'
            alt='header-green-line'
            className={styles.headerGreenLine}
          />

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav}>
            {onHeaderTextLinks.map((info, index) => (
              <button
                key={index}
                type='button'
                onClick={() => scrollToSection(info.linkToPage)}
                className={styles.navLink}>
                {info.title}
              </button>
            ))}
          </nav>

          <a href='https://x.com/BlackTowerCrew' target='_blank'>
            <BsTwitterX className={styles.iconTwitter} />
          </a>

          {/* Mobile menu button */}
          <button
            type='button'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={styles.mobileMenuButton}
            aria-label='Меню'>
            {isMenuOpen ? (
              <BsX className={styles.icon} />
            ) : (
              <AiOutlineMenu className={styles.icon} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={styles.mobileNav}>
            <nav className={styles.mobileNavList}>
              {onHeaderTextLinks.map((info, index) => (
                <button
                  key={index}
                  type='button'
                  onClick={() => scrollToSection(info.linkToPage)}
                  className={styles.mobileNavLink}>
                  {info.title}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
