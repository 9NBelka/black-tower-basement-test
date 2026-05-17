import styles from './AboutUs.module.scss';

export default function AboutUs() {
  return (
    <section className={styles.aboutUs} id='aboutUs'>
      <div className={styles.container}>
        <div className={styles.mainBlock}>
          <div className={styles.leftSide}>
            <div className={styles.titleContainer}>
              <img src='/images/aboutUs-green-line.png' alt='aboutUs-green-line' />
              <h3 className={styles.title}>BLACK TOWER BASEMENT</h3>
            </div>
            <p className={styles.desc}>
              Indie studio. Released Greedventory - ironic RPG with unique challenging
              mouse'n'keyboard combat served in detailed pixelart.
            </p>
            <div className={styles.logoAboutUsBlock}>
              <img
                src='/images/logo-about-us.png'
                alt='logo-about-us'
                className={styles.logoAboutUs}
              />
            </div>
          </div>
          <div className={styles.rightSide}>
            <div className={styles.photoUpBlock}>
              <img src='/images/about-us-one.png' alt='alex' className={styles.photoUpBlockImg} />
              <img src='/images/about-us-two.png' alt='alex' className={styles.photoUpBlockImg} />
            </div>
            <div className={styles.photoDownBlock}>
              <img
                src='/images/about-us-three.png'
                alt='alex'
                className={styles.photoDownBlockImg}
              />
              <img
                src='/images/about-us-four.png'
                alt='alex'
                className={styles.photoDownBlockImg}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
