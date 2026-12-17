import React, { useState, useEffect } from 'react';
import { GameProvider } from './context/GameContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastNotification } from './components/ToastNotification';
import { HomeView } from './views/HomeView';
import { StudioView } from './views/StudioView';
import { ChallengeView } from './views/ChallengeView';
import { MiniGamesView } from './views/MiniGamesView';
import { CollectionView } from './views/CollectionView';
import { LearnView } from './views/LearnView';
import { RewardsView } from './views/RewardsView';
import { ProfileView } from './views/ProfileView';

function BeautyGameApp() {
  const [currentTab, setCurrentTab] = useState('home');

  // Listen to popstate or window changes if needed
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-pink-300 selection:text-pink-900">
      <div>
        <Navbar currentTab={currentTab} setTab={setCurrentTab} />
        <ToastNotification />

        <main className="transition-opacity duration-300 ease-in-out">
          {currentTab === 'home' && <HomeView setTab={setCurrentTab} />}
          {currentTab === 'studio' && <StudioView setTab={setCurrentTab} />}
          {currentTab === 'challenge' && <ChallengeView setTab={setCurrentTab} />}
          {currentTab === 'minigames' && <MiniGamesView />}
          {currentTab === 'collection' && <CollectionView setTab={setCurrentTab} />}
          {currentTab === 'learn' && <LearnView setTab={setCurrentTab} />}
          {currentTab === 'rewards' && <RewardsView setTab={setCurrentTab} />}
          {currentTab === 'profile' && <ProfileView setTab={setCurrentTab} />}
        </main>
      </div>

      <Footer setTab={setCurrentTab} />
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <BeautyGameApp />
    </GameProvider>
  );
}
