import { Routes, Route, useLocation } from 'react-router-dom';
import './App.scss';
import { useEffect, Suspense } from 'react';
import BlackTowerBasement from './pages/BlackTowerBasement/BlackTowerBasement';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse/TermsOfUse';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

export default function App() {
  function ScrollToHash() {
    const { hash } = useLocation();

    useEffect(() => {
      if (hash) {
        const targetElement = document.getElementById(hash.replace('#', ''));
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, [hash]);

    return null;
  }

  return (
    <div>
      <Suspense fallback={<div className='loading'>Загрузка...</div>}>
        {/* <ScrollToHash /> */}
        <Routes>
          <Route path='/' element={<BlackTowerBasement />} />
          {/* <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/terms-of-use' element={<TermsOfUse />} /> */}
          <Route path='*' element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  );
}
