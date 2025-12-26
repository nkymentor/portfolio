import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Blog from './components/Blog';
import RevealTransition from './components/RevealTransition';
import './App.css';

function App() {
  const [targetPage, setTargetPage] = useState('home');
  const [displayedPage, setDisplayedPage] = useState('home');
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage === displayedPage || isAnimating) return;

    setTargetPage(newPage);
    setIsAnimating(true);
  };

  const handleReveal = () => {
    setDisplayedPage(targetPage);
    window.scrollTo(0, 0);
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
  };

  return (
    <>
      {/* PRELOADER STARTS */}
      {loading && (
        <div id="preloader" className={!loading ? 'preloader-loaded' : ''}>
          <div className="line"></div>
        </div>
      )}
      {/* PRELOADER ENDS */}

      {/* REVEAL TRANSITION */}
      <RevealTransition
        isAnimating={isAnimating}
        onReveal={handleReveal}
        onComplete={handleAnimationComplete}
      />

      <Sidebar activePage={targetPage} setActivePage={handlePageChange} />

      {/* Main Content Starts */}
      <div className="pages">
        <Home isActive={displayedPage === 'home'} setActivePage={handlePageChange} />
        <About isActive={displayedPage === 'about'} />
        <Portfolio isActive={displayedPage === 'portfolio'} />
        <Contact isActive={displayedPage === 'contact'} />
        <Blog isActive={displayedPage === 'blog'} />
      </div>

    </>
  );
}

export default App;
