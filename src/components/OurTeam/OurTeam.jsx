import { FiPlay } from 'react-icons/fi';
import styles from './OurTeam.module.scss';
import { MdOutlineFileDownload } from 'react-icons/md';
import { BsClock, BsNintendoSwitch, BsPcDisplay, BsPlaystation, BsXbox } from 'react-icons/bs';
import { IoGameControllerOutline } from 'react-icons/io5';
import { SiSteamdeck } from 'react-icons/si';
import clsx from 'clsx';
import { GrCycle } from 'react-icons/gr';

export default function OurTeam() {
  const teammates = [
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Alex Naumenko',
      jobTitle: 'Studio Director',
      statsTimes: '13 years',
      description: 'Previously Architect on RAID: Shadow Legends (Plarium)',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Kate Revvo',
      jobTitle: 'Technical Director',
      statsTimes: '12 years',
      description: 'Previously Team Lead on RAID: Shadow Legends (Plarium)',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Kosty Kravtsov',
      jobTitle: 'Team Lead',
      statsTimes: '8 years',
      description: 'Previously Team Lead at Bini Games',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Dmitry Shudra',
      jobTitle: 'Game Designer',
      statsTimes: '12 years',
      description: 'Previously Design Lead on SAND: Raiders of Sophie (Hologryph)',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Artem Vodoriz',
      jobTitle: 'Artist',
      statsTimes: '10 years',
      description: 'Created FoxTail',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Yuri Gordeev',
      jobTitle: 'Artist & UI/UX',
      statsTimes: '12 years',
      description: 'Created Redungeon',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Ihor Shudra',
      jobTitle: 'Unity Developer & Audio',
      statsTimes: '6 years',
      description: 'Previously Gameplay & Tools for indie titles',
    },
    {
      image: '/images/aboutUs-alex.jpg',
      name: 'Illia Semyvolos',
      jobTitle: 'Project Manager & QA',
      statsTimes: '5 years',
      description: 'Previously R&D & Prototyping at Bini Games',
    },
  ];

  return (
    <section className={styles.ourTeam} id='ourTeam'>
      <img
        src='/images/our-team-background.png'
        alt='our-team-background'
        className={styles.ourTeamBackground}
      />
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>OUR TEAM</h3>
          <p className={styles.desc}>
            Developers with decades of combined experience in game industry Developers with decades
            of combined experience in game industry
          </p>
        </div>
        <div className={styles.cards}>
          {teammates.map((teammate, idx) => (
            <div className={styles.card} key={idx}>
              <div className={styles.imageBlock}>
                <div className={styles.heroGradient} />
                <img src={teammate.image} alt='' />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.name}>{teammate.name}</h3>
                <p className={styles.jobTitle}>{teammate.jobTitle}</p>
                <div className={styles.statsBlock}>
                  <BsClock className={styles.statsTimesIcon} />
                  <p className={styles.statsTimes}>{teammate.statsTimes}</p>
                </div>
                <p className={styles.teammateDesc}>{teammate.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.badgesBlock}>
          <div className={styles.badge}>
            <GrCycle className={clsx(styles.badgeStatsIcon, styles.lightBlue)} />
            <h4 className={styles.badgeTitle}>Full-Cycle Development</h4>
          </div>
          <div className={styles.badge}>
            <BsClock className={styles.badgeStatsIcon} />
            <h4 className={styles.badgeTitle}>75+</h4>
            <p className={styles.badgeDesc}>Years Combined Experience</p>
          </div>
          <div className={styles.badge}>
            <IoGameControllerOutline className={clsx(styles.badgeStatsIcon, styles.lightGreen)} />
            <div className={styles.iconsBlock}>
              <BsPcDisplay className={styles.badgeIcon} />
              <BsNintendoSwitch className={styles.badgeIcon} />
              <BsPlaystation className={styles.badgeIcon} />
              <BsXbox className={styles.badgeIcon} />
              <SiSteamdeck className={styles.badgeIcon} />
            </div>
            <p className={styles.badgeDesc}>All devices</p>
          </div>
        </div>
      </div>
    </section>
  );
}
