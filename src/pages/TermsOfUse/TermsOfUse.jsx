import clsx from 'clsx';
import styles from './TermsOfUse.module.scss';
import { useOutletContext } from 'react-router-dom';

export default function TermsOfUse() {
  return (
    <div className={styles.privacyPolicyMainBlock}>
      <div className={styles.privacyPolicyBlock}>
        <h1 className={styles.privacyPolicyTitle}>Terms of Use</h1>

        <p className={styles.privacyPolicyDescriptions}>
          Welcome to the MechOrbit website. By using our Website, you agree to comply with these
          Terms of Use. If you do not agree with any part of these terms, please do not use the
          Website.
        </p>

        <div className={styles.privacyPolicyMainList}>
          <h4 className={styles.privacyPolicyMainListTitle}>1. General Provisions</h4>
          <p className={styles.privacyPolicyMainListDescriptions}>
            These Terms of Use govern your access to and use of the MechOrbit Website.
          </p>

          <h4 className={styles.privacyPolicyMainListTitle}>2. Use of the Website</h4>
          <ul className={styles.privacyPolicyList}>
            <li>You agree to use the Website only for lawful purposes;</li>
            <li>You must not use the Website for fraudulent or illegal activities;</li>
            <li>You must not attempt unauthorized access to the Website systems.</li>
          </ul>

          <h4 className={styles.privacyPolicyMainListTitle}>3. Intellectual Property</h4>
          <p className={styles.privacyPolicyMainListDescriptions}>
            All content on the Website is the property of MechOrbit or used lawfully and is
            protected by copyright laws.
          </p>

          <h4 className={styles.privacyPolicyMainListTitle}>4. Limitation of Liability</h4>
          <p className={styles.privacyPolicyMainListDescriptions}>
            MechOrbit shall not be liable for any direct or indirect damages arising from the use or
            inability to use the Website.
          </p>

          <h4 className={styles.privacyPolicyMainListTitle}>5. Changes to the Terms</h4>
          <p className={styles.privacyPolicyMainListDescriptions}>
            We reserve the right to update these Terms of Use at any time. Continued use of the
            Website constitutes acceptance of the updated terms.
          </p>

          <h4 className={styles.privacyPolicyMainListTitle}>6. Contact Information</h4>
          <p className={styles.privacyPolicyMainListDescriptions}>
            If you have any questions about these Terms of Use, please contact us:
          </p>
          <p className={styles.privacyPolicyMainListDescriptions}>Email: hello@mechorbit.com</p>
        </div>
      </div>
    </div>
  );
}
