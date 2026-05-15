import { useState } from 'react';
import styles from './HeroScreen.module.scss';
import clsx from 'clsx';

// Каждый слайд несёт своё фоновое изображение и два badge-изображения
const slides = [
  {
    id: 0,
    title: 'GREEDVENTORY',
    description1:
      'Greedventory is a gorgeous pixel-art linear action RPG experience, where the only thing between you and an embarrassingly swift death is your mouse.',
    description2:
      'Strike, parry, and cast powerful spells on your enemies, loot ancient treasures, explore a brutal realm, and become the hero you never wanted to be!',
    // Заменить на реальный арт игры
    bgImage: 'images/hero-slide-greedventory.jpg',
    // Заменить на реальные badge-картинки
    award1: '/images/devPlay-one.png',
    award2: '/images/devPlay-two.png',
  },
  {
    id: 1,
    title: 'GREEDVENTORY111',
    description1:
      'Greedventory is a gorgeous pixel-art linear action RPG experience, where the only thing between you and an embarrassingly swift death is your mouse.',
    description2:
      'Strike, parry, and cast powerful spells on your enemies, loot ancient treasures, explore a brutal realm, and become the hero you never wanted to be!',
    // Заменить на реальный арт игры
    bgImage: 'images/hero-slide-greedventory.jpg',
    // Заменить на реальные badge-картинки
    award1: '/images/devPlay-one.png',
    award2: '/images/devPlay-two.png',
  },
];

export default function HeroScreen() {
  const [activeSlide] = useState(0);
  const slide = slides[activeSlide];

  return (
    <>
      <section className={styles.hero} id='hero'>
        <div className={styles.heroSlideBg}>
          <img src={slide.bgImage} alt={slide.title} aria-hidden='true' />
        </div>

        <div className={styles.overlay}></div>

        <div className={styles.heroPanelBlack} />
        <div className={styles.heroPanelGreen} />

        {/* Контент */}
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{slide.title}</h1>
            <p className={styles.heroDesc}>{slide.description1}</p>
            <p className={styles.heroDesc}>{slide.description2}</p>

            <a href='#' className={styles.heroCta}>
              <div className={styles.heroCtaLine} />
              <span className={styles.heroCtaText}>Read More</span>
            </a>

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
          </div>
        </div>

        {/* <div className={styles.heroDots}>
          {[...Array(Math.max(slides.length, 3))].map((_, i) => (
            <button
              key={i}
              className={clsx(styles.heroDot, i === activeSlide ? 'active' : '')}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div> */}
      </section>
    </>
  );
}
