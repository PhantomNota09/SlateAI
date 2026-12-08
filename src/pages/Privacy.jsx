import { Link } from 'react-router-dom';
import './Legal.css';
import { useDocumentMeta } from '../core/hooks/useDocumentMeta';

const Privacy = () => {
  useDocumentMeta({ title: 'Privacy Policy | Slate', description: 'How Slate collects, uses and protects your information, including optional analytics.', path: '/privacy' });
  return (
    <div className="legal-page">
      <div className="legal-container">
        <Link to="/" className="back-link">← Back to Home</Link>
        
        <h1>Privacy Policy</h1>
        <p className="last-updated">Effective and last updated: December 7, 2026</p>

        <div className="legal-content">
          <h2>Introduction</h2>
          <p>Slate ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Slate apps for iOS and Android and the Slate web app (together, the "app"). Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the application.</p>

          <h2>Information We Collect</h2>
          <p>We collect information you provide directly to us:</p>
          <ul>
            <li><strong>Account Information:</strong> Name, email address, and password (encrypted)</li>
            <li><strong>Profile Data:</strong> Display name, profile picture (if provided)</li>
            <li><strong>Preferences:</strong> Movie ratings, favorites, watchlists, and viewing preferences</li>
            <li><strong>Usage Data:</strong> App interactions, features used, and session information (see Analytics below)</li>
            <li><strong>Device Information:</strong> Device type, operating system version, and unique device identifiers</li>
            <li><strong>Log Data:</strong> IP address, access times, and error logs</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide, maintain, and improve our movie recommendation service</li>
            <li>Personalize your experience and deliver tailored content</li>
            <li>Process your account registration and authentication</li>
            <li>Send you technical notices, updates, and support messages</li>
            <li>Respond to your comments, questions, and customer service requests</li>
            <li>Analyze usage patterns and trends to improve our service</li>
            <li>Detect, prevent, and address technical issues and security threats</li>
            <li>Comply with legal obligations and protect our legal rights</li>
          </ul>

          <h2>Data Storage and Security</h2>
          <p><strong>Where We Store Data:</strong> Your data is stored securely using Firebase services provided by Google LLC. We implement industry-standard security measures including:</p>
          <ul>
            <li>Encryption of data in transit and at rest</li>
            <li>Secure authentication protocols</li>
            <li>Regular security assessments</li>
            <li>Access controls and monitoring</li>
          </ul>
          <p>However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security of your data.</p>

          <h2>Services We Use and What They Receive</h2>
          <p>Slate is built on the following services. These are also the only parties your data is shared with to run the app.</p>

          <h3>Firebase Authentication, Cloud Firestore and Cloud Functions (Google LLC)</h3>
          <p>Firebase Authentication handles sign-up and sign-in. Cloud Firestore stores your account and profile (display name, username, preferences), your ratings and watched movies, your Watch Later list, movies you dismissed, your friends and friend requests, your streaks and your badges. Cloud Functions run Slate's recommendation engine and act as a server-side gateway to TMDb and Gemini, so the keys for those services never reach your device. We use these to provide the app and keep it in sync.</p>

          <h3>Google Sign-In</h3>
          <p>If you choose to sign in with Google, we receive your name, email address and profile photo from your Google account. We use them to create and identify your Slate account. We do not receive your Google password.</p>

          <h3>Firebase Analytics (Google Analytics)</h3>
          <p>With your consent on the web, and as described in the app, we use Firebase Analytics to understand how Slate is used and to improve it. It uses a pseudonymous app-instance ID that Firebase creates for each install or browser. We log app interactions such as the screens you open and your actions on recommendation cards (for example rated, dismissed, saved or skipped), sign-up and sign-in, onboarding steps, and the share or download links that brought you to Slate. We never log your email address, your name, free text you type (including searches), or your username. We do not use analytics for advertising. Analytics data is kept for 14 months. On the web you can change your choice at any time with "Analytics settings" in the footer, and we honour the browser's Global Privacy Control signal as a refusal.</p>

          <h3>TMDb (The Movie Database)</h3>
          <p>Movie titles, posters and details come from TMDb. When you search, the text you type is sent to TMDb through Slate's server so it can return results; your account details are not sent. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>

          <h3>JustWatch</h3>
          <p>Streaming availability data is provided by JustWatch, through TMDb. We use it to show where a movie is available to stream.</p>

          <h3>Letterboxd</h3>
          <p>If you choose to import your Letterboxd history, we read the public RSS feed or the CSV file you provide, and only the movie data in it, to bring your ratings and watched films into Slate. On Android, the CSV is read only from the file you pick with the system file picker; Slate gets no other access to your files. Nothing is imported unless you start it.</p>

          <h3>Gemini (Google)</h3>
          <p>The optional Advanced Analytics feature sends only aggregate statistics to Google's Gemini model: the number of movies you have rated, your average rating, your top genre names and an exploration score. It does not receive your name, email address, username or any movie titles.</p>

          <h3>One account on iOS, Android and the web</h3>
          <p>The iOS app, the Android app and the web app use the same Firebase project, so a Slate account is the same account on every platform and your data is shared between them.</p>

          <h3>What we do not do</h3>
          <ul>
            <li>We do not sell your data.</li>
            <li>We show no ads.</li>
            <li>We do not access your contacts or microphone. On iOS, Slate reads a photo from your library only when you choose one as your profile picture. The Android app has no photo-library access.</li>
          </ul>

          <p>These services have their own privacy policies:</p>
          <ul>
            <li>Firebase Privacy Policy: <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">firebase.google.com/support/privacy</a></li>
            <li>Google Privacy Policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></li>
            <li>TMDb Privacy Policy: <a href="https://www.themoviedb.org/privacy-policy" target="_blank" rel="noopener noreferrer">themoviedb.org/privacy-policy</a></li>
            <li>JustWatch Privacy Policy: <a href="https://www.justwatch.com/us/privacy-policy" target="_blank" rel="noopener noreferrer">justwatch.com/us/privacy-policy</a></li>
          </ul>

          <h2>Data Sharing and Disclosure</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your data only in the following circumstances:</p>
          <ul>
            <li>With your explicit consent</li>
            <li>To comply with legal obligations, court orders, or government requests</li>
            <li>To enforce our Terms of Service or protect our rights, property, and safety</li>
            <li>In connection with a merger, acquisition, or sale of assets (with notice to users)</li>
            <li>With service providers who assist in operating our app (under confidentiality agreements)</li>
          </ul>

          <h2>Data Retention</h2>
          <p>We retain your personal information for as long as your account is active or as needed to provide you services. You may delete your account at any time, and we will delete your data within 30 days, except where we are required to retain it for legal purposes. Analytics data is kept for 14 months. See <Link to="/delete-account">Account and Data Deletion</Link> for how to delete your account, with or without the app, and exactly what is removed.</p>

          <h2>Your Rights and Choices</h2>
          <p>Depending on your location, you may have the following rights:</p>
          <ul>
            <li><strong>Access:</strong> Request a copy of your personal data</li>
            <li><strong>Correction:</strong> Request correction of inaccurate data</li>
            <li><strong>Deletion:</strong> Request deletion of your account and data</li>
            <li><strong>Portability:</strong> Request a copy of your data in a portable format</li>
            <li><strong>Opt-out:</strong> Decline promotional communications (account-related emails still required)</li>
            <li><strong>Withdraw consent:</strong> Revoke previously granted permissions</li>
          </ul>
          <p><strong>How to Exercise Rights:</strong> To exercise these rights, please contact us at <a href="mailto:slateai09@gmail.com">slateai09@gmail.com</a></p>

          <h2>California Privacy Rights</h2>
          <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, use, and disclose, and the right to request deletion of your personal information.</p>

          <h2>International Users</h2>
          <p>Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that are different from the laws of your country. By using our service, you consent to such transfer.</p>

          <h2>Children's Privacy</h2>
          <p>Slate is for a general audience and is not directed at children. Our service is not intended for users under 13 years of age (or 16 in the European Economic Area). We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately, and we will take steps to delete such information.</p>

          <h2>Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time to reflect changes in our practices or for legal, regulatory, or operational reasons. We will notify you of any material changes by updating the "Last Updated" date and, where appropriate, by posting a notice in the app or sending you an email. Your continued use of the app after changes constitutes acceptance of the updated policy.</p>

          <h2>Contact Us</h2>
          <p>If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:</p>
          <p><strong>Email:</strong> <a href="mailto:slateai09@gmail.com">slateai09@gmail.com</a></p>
          <p>We will respond to your inquiry within 30 days.</p>

          <p className="copyright">© 2026 Slate. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;