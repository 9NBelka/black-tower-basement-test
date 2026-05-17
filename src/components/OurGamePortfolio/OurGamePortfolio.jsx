import { FiPlay } from 'react-icons/fi';
import styles from './OurGamePortfolio.module.scss';
import { FaRegStar, FaSteam } from 'react-icons/fa';
import { MdOutlineFileDownload } from 'react-icons/md';

export default function OurGamePortfolio() {
  const games = [
    {
      title: 'GREEDVENTORY',
      description:
        'Greedventory is a gorgeous pixel-art linear action RPG experience, where the only thing between you and an embarrassingly swift death is your mouse.',
      genre: 'Action RPG',
      platform: 'iOS, Android',
      image: '/images/hero-slide-greedventory.jpg',
      stats: '2.5M+',
      linkToDetails: 'https://store.steampowered.com/app/1895820/Greedventory',
      rating: 4.8,
    },
    {
      title: 'Defender of the Crown: The Legend Returns',
      description:
        'The legendary medieval strategy adventure has returned – enhanced for a new generation of knights. Conquer provinces, raise armies, storm castles, and influence the balance of power through bold strategy and action moments.',
      genre: 'Simulation',
      platform: 'Oculus, HTC Vive',
      image: '/images/hero-slide-defender.png',
      stats: '2.5M+',
      linkToDetails:
        'https://store.steampowered.com/app/4208140/Defender_of_the_Crown_The_Legend_Returns/',
      rating: 4.7,
    },
  ];

  return (
    <section className={styles.ourGamePortfolio} id='ourGames'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>Our Games</h3>
        </div>
        <div className={styles.cards}>
          {games.map((game, idx) => (
            <div className={styles.card} key={idx}>
              <div className={styles.imageBlock}>
                <img src={game.image} alt='' />
              </div>
              <div className={styles.cardContent}>
                {/* <div className={styles.genreAndPlatformblock}>
                  <p className={styles.genre}>{game.genre}</p>
                  <p className={styles.platform}>{game.platform}</p>
                </div> */}
                <h3 className={styles.gameName}>{game.title}</h3>
                <p className={styles.gameDesc}>{game.description}</p>
                <div className={styles.statsAndButton}>
                  <div className={styles.statsBlock}>
                    <a href={game.linkToDetails} target='_blank'>
                      <FaSteam className={styles.statsIcon} />
                    </a>
                    {/* <p className={styles.stats}>{game.stats}</p> */}
                  </div>

                  {/* <a href={game.linkToDetails} className={styles.linkToDetails} target='_blank'>
                    <FiPlay className={styles.linkToDetailsIcon} />
                    View Details
                  </a> */}
                </div>
              </div>
              {/* <div className={styles.ratingBlock}>
                <FaRegStar className={styles.starIcon} />
                <p className={styles.starText}>{game.rating}</p>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
