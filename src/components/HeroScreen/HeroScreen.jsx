import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './HeroScreen.module.scss';
import clsx from 'clsx';
import { FaSteam } from 'react-icons/fa';

const SLIDE_INTERVAL = 5000; // ms между автопереключением

const slides = [
  {
    id: 0,
    title: 'GREEDVENTORY',
    description1:
      'Greedventory is a gorgeous pixel-art linear action RPG experience, where the only thing between you and an embarrassingly swift death is your mouse.',
    description2:
      'Strike, parry, and cast powerful spells on your enemies, loot ancient treasures, explore a brutal realm, and become the hero you never wanted to be!',
    bgImage: 'images/hero-slide-greedventory.jpg',
    award1: '/images/devPlay-one.png',
    award2: '/images/devPlay-two.png',
    linkToSteam: 'https://store.steampowered.com/app/1895820/Greedventory',
  },
  {
    id: 1,
    title: 'Defender of the Crown: The Legend Returns',
    description1:
      'The legendary medieval strategy adventure has returned – enhanced for a new generation of knights. Conquer provinces, raise armies, storm castles, and influence the balance of power through bold strategy and action moments.',
    description2: '',
    bgImage: 'images/hero-slide-defender.png',
    award1: '',
    award2: '',
    linkToSteam:
      'https://store.steampowered.com/app/4208140/Defender_of_the_Crown_The_Legend_Returns/',
  },
];

export default function HeroScreen() {
  const [activeSlide, setActiveSlide] = useState(0);
  // Флаг анимации — при смене слайда контент перезапускает fadeUp
  const [animKey, setAnimKey] = useState(0);
  const intervalRef = useRef(null);

  const goToSlide = useCallback((index) => {
    const next = (index + slides.length) % slides.length;
    setActiveSlide(next);
    setAnimKey((k) => k + 1); // перезапуск CSS-анимаций
  }, []);

  const startAutoplay = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setAnimKey((k) => k + 1);
        return next;
      });
    }, SLIDE_INTERVAL);
  }, []);

  // Запуск автоплея при монтировании
  useEffect(() => {
    startAutoplay();
    return () => clearInterval(intervalRef.current);
  }, [startAutoplay]);

  const handleDotClick = (index) => {
    goToSlide(index);
    startAutoplay(); // сброс таймера при ручном переключении
  };

  const slide = slides[activeSlide];

  return (
    <section className={styles.hero} id='hero'>
      {/* Фоновые изображения всех слайдов — переключаем opacity */}
      {slides.map((s, i) => (
        <div
          key={s.id}
          className={clsx(styles.heroSlideBg, i === activeSlide && styles.heroSlideBgActive)}>
          <img src={s.bgImage} alt={s.title} aria-hidden='true' />
        </div>
      ))}

      <div className={styles.overlay} />
      <div className={styles.heroPanelBlack} />
      <div className={styles.heroPanelGreen} />

      {/* Контент — key сбрасывает анимации при смене слайда */}
      <div className={styles.container}>
        <div className={styles.heroContent} key={animKey}>
          <h1 className={styles.heroTitle}>{slide.title}</h1>
          <p className={styles.heroDesc}>{slide.description1}</p>
          {slide.description2 && <p className={styles.heroDesc}>{slide.description2}</p>}

          {slide.award2 && (
            <div className={styles.heroAwards}>
              <img
                className={styles.heroAwardImg}
                src={slide.award1}
                alt='Best Innovation Winner'
              />
              <img
                className={styles.heroAwardImg}
                src={slide.award2}
                alt='Best Game of The Show Winner'
              />
            </div>
          )}

          <a href={slide.linkToSteam} className={styles.heroCta} target='_blank'>
            <FaSteam className={styles.statsIcon} />
            <span className={styles.heroCtaText}>Steam</span>
          </a>
        </div>
      </div>

      {/* Точки навигации */}
      <div className={styles.heroDots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={clsx(styles.heroDot, i === activeSlide && styles.active)}
            onClick={() => handleDotClick(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
