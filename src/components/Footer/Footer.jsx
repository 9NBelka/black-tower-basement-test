import { FaMapMarkerAlt, FaPhone, FaClock, FaEnvelope } from 'react-icons/fa';
import styles from './Footer.module.scss';
import { useState } from 'react';
import { BsFacebook, BsInstagram, BsTelegram } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { LuGithub, LuLinkedin, LuTwitter, LuYoutube } from 'react-icons/lu';

const Footer = ({ onHeaderTextLinks }) => {
  const services = [
    {
      title: 'Mobile Development',
      linkToPage: 'aboutUs',
    },
    {
      title: 'PC Development',
      linkToPage: 'ourGames',
    },
    {
      title: 'VR/AR Development',
      linkToPage: 'collaborate',
    },
    {
      title: 'Rapid Prototyping',
      linkToPage: 'contact',
    },
  ];

  const resources = [
    {
      title: 'Pricing',
      linkToPage: 'aboutUs',
    },
    {
      title: 'Process',
      linkToPage: 'ourGames',
    },
    {
      title: 'Contact',
      linkToPage: 'collaborate',
    },
    {
      title: 'FAQ',
      linkToPage: 'contact',
    },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.flex}>
          {/* Company Info */}
          <div className={styles.mainBlock}>
            <div className={styles.logoBlock} onClick={() => scrollToSection('hero')}>
              <div className={styles.logo}>
                <img src='./images/logo-footer.png' alt='logo-footer' />
              </div>
              <h3 className={styles.logoText}>Black Tower Basement</h3>
            </div>
            <p className={styles.companyDescription}>
              Professional Unity game development studio specializing in mobile, PC, and VR/AR
              experiences. Transform your game vision into reality with our expert team.
            </p>
            <div className={styles.socialLinks}>
              <a
                href='https://www.facebook.com/azr.yug/'
                className={styles.socialLink}
                target='_blank'>
                <LuLinkedin className={styles.socialLinkIcon} />
              </a>
              <a
                href='https://www.instagram.com/azr.yug/'
                className={styles.socialLink}
                target='_blank'>
                <LuTwitter className={styles.socialLinkIcon} />
              </a>
              {/* <a
                href='https://www.instagram.com/azr.yug/'
                className={styles.socialLink}
                target='_blank'>
                <LuGithub className={styles.socialLinkIcon} />
              </a>
              <a
                href='https://www.instagram.com/azr.yug/'
                className={styles.socialLink}
                target='_blank'>
                <LuYoutube className={styles.socialLinkIcon} />
              </a> */}
            </div>
          </div>

          {/* Services */}
          {/* <div className={styles.services}>
            <h4 className={styles.sectionTitle}>Services</h4>
            <ul className={styles.serviceList}>
              {services.map((service, index) => (
                <li key={index}>
                  <a className={styles.serviceLink} href={service.linkToPage} target='_blank'>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}

          <div className={styles.services}>
            <h4 className={styles.sectionTitle}>Company</h4>
            <ul className={styles.serviceList}>
              {onHeaderTextLinks.map((info, index) => (
                <li key={index}>
                  <a
                    className={styles.serviceLink}
                    onClick={() => scrollToSection(info.linkToPage)}>
                    {info.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* <div className={styles.services}>
            <h4 className={styles.sectionTitle}>Resources</h4>
            <ul className={styles.serviceList}>
              {resources.map((resource, index) => (
                <li key={index}>
                  <a className={styles.serviceLink} href={resource.linkToPage}>
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {currentYear} Black Tower Basement. All rights reserved.
          </p>
          {/* <div className={styles.bottomLinks}>
            <Link to='/privacy-policy' className={styles.bottomLink} target='_blank'>
              Privacy Policy
            </Link>
            <Link to='/terms-of-use' className={styles.bottomLink} target='_blank'>
              Terms of Service
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
