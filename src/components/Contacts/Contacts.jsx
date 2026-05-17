import { FiMail } from 'react-icons/fi';
import styles from './Contacts.module.scss';
import { HiMail } from 'react-icons/hi';

export default function Contacts() {
  return (
    <section className={styles.contacts} id='contacts'>
      <div className={styles.container}>
        <div className={styles.mainBlock}>
          <div className={styles.titleContainer}>
            <img src='/images/aboutUs-green-line.png' alt='aboutUs-green-line' />
            <h3 className={styles.title}>Contacts</h3>
          </div>
          <div className={styles.mailAndDescMain}>
            <div className={styles.mailAndDesc}>
              <div className={styles.iconAndTextBlock}>
                <HiMail className={styles.icon} />
                <p className={styles.textMail}>biz@blacktowerbasement.com</p>
              </div>
              <p className={styles.desc}>Business & collaboration</p>
            </div>
            <div className={styles.mailAndDesc}>
              <div className={styles.iconAndTextBlock}>
                <HiMail className={styles.icon} />
                <p className={styles.textMail}>support@blacktowerbasement.com</p>
              </div>
              <p className={styles.desc}>Help & support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
