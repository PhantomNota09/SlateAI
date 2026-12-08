import { Link } from 'react-router-dom';
import './Legal.css';
import { useDocumentMeta } from '../core/hooks/useDocumentMeta';

const DeleteAccount = () => {
  useDocumentMeta({ title: 'Account and Data Deletion | Slate', description: 'How to delete your Slate account and data, in the app or without installing it, and exactly what is deleted.', path: '/delete-account' });
  return (
    <div className="legal-page">
      <div className="legal-container">
        <Link to="/" className="back-link">← Back to Home</Link>

        <h1>Account and Data Deletion</h1>
        <p className="last-updated">Effective: December 7, 2026</p>

        <div className="legal-content">
          <p>You can delete your Slate account and its data at any time. This page works without signing in, so you do not need the app to request deletion.</p>

          <h2>Delete your account in the app</h2>
          <ol>
            <li>Open Slate and go to <strong>Profile</strong>, then <strong>Settings</strong> (the gear icon).</li>
            <li>Tap <strong>Delete Account</strong>.</li>
            <li>Slate asks you to sign in again to confirm it is you. It then deletes your account and data.</li>
          </ol>
          <p>On the web, sign in and open <Link to="/app/account">your account page</Link> to do the same.</p>

          <h2>Request deletion without the app</h2>
          <p>Email <a href="mailto:slateai09@gmail.com?subject=Slate%20account%20deletion%20request">slateai09@gmail.com</a> from the email address on your Slate account and ask us to delete your account. If you signed up with Google, use the Google account email. We will delete your account and its data within 30 days and confirm by email when it is done.</p>

          <h2>What is deleted</h2>
          <ul>
            <li>Your sign-in (Firebase Authentication account)</li>
            <li>Your profile: display name, username and preferences</li>
            <li>Your ratings and watched movies, your Watch Later list and the movies you dismissed</li>
            <li>Your stats, streaks and badges, and your saved analytics insights</li>
            <li>Your imported Letterboxd data</li>
            <li>Your friends list, on your side and on your friends' side</li>
            <li>The friend requests you sent</li>
            <li>Your username, which becomes available for others to claim</li>
          </ul>

          <h2>What is kept</h2>
          <ul>
            <li><strong>Analytics data:</strong> usage events are recorded under an anonymous app-instance ID, not your name or email, and Google Analytics keeps them for up to 14 months. After that they are deleted automatically.</li>
            <li><strong>Friend requests you received:</strong> a request someone sent you is stored on their side, so it may remain after your account is gone. If it was still pending, it is marked as declined.</li>
          </ul>
          <p>We keep nothing else once deletion is complete, except where the law requires us to.</p>

          <h2>More information</h2>
          <p>See our <Link to="/privacy">Privacy Policy</Link> for how we handle your data, or contact us at <a href="mailto:slateai09@gmail.com">slateai09@gmail.com</a>.</p>

          <p className="copyright">© 2026 Slate. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccount;
