import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import AuthModal from './components/auth/AuthModal';
import HeroLandingPage from './components/landing/HeroLandingPage';
import MatchmakerDashboard from './components/matchmaker/MatchmakerDashboard';
import FriendsHub from './components/friends/FriendsHub';
import SquadsHub from './components/squads/SquadsHub';
import NewsHub from './components/news/NewsHub';
import AdminDashboard from './components/admin/AdminDashboard';
import ChatDrawer from './components/chat/ChatDrawer';
import ProfileHub from './components/profile/ProfileHub';
import { User, LogOut, Copy, Check } from 'lucide-react';

function App() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('matchmaker');
  const [activeChatTarget, setActiveChatTarget] = useState(null);
  const [copiedId, setCopiedId] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const selectTab = (tab) => {
    setActiveTab(tab);
    setIsAccountMenuOpen(false);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (!isAccountMenuOpen) return;
    const closeOnEscape = (e) => e.key === 'Escape' && setIsAccountMenuOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isAccountMenuOpen]);

  const handleOpenChat = (target) => {
    setActiveChatTarget(target);
  };

  const handleCopyId = () => {
    if (user?.id) {
      navigator.clipboard.writeText(String(user.id));
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const userDisplayName = user?.gamer_tag || user?.username || 'Gamer';

  return (
    <div className={isAuthenticated ? 'hasBottomNav' : undefined} style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* NAVBAR WITH TOP NAVIGATION MENU BAR */}
      <Navbar 
        activeTab={activeTab} 
        onSelectTab={selectTab}
        isAccountMenuOpen={isAccountMenuOpen}
        onToggleAccountMenu={() => setIsAccountMenuOpen((prev) => !prev)}
      />

      {/* ACCOUNT MENU */}
      {isAuthenticated && isAccountMenuOpen && (
        <>
          <div className="accountMenuBackdrop" onClick={() => setIsAccountMenuOpen(false)} />
          <div className="accountMenu">
            <div>
              <strong style={{ display: 'block', fontSize: '15px', overflowWrap: 'anywhere' }}>{userDisplayName}</strong>
              <span style={{ color: 'var(--text2)', fontSize: '13px', overflowWrap: 'anywhere' }}>{user?.email}</span>
            </div>

            <button type="button" className="glassBtn" onClick={() => selectTab('profile')}>
              <User size={15} />
              <span>View profile</span>
            </button>
            <button type="button" className="glassBtn" onClick={handleCopyId}>
              {copiedId ? <Check size={15} color="var(--emerald)" /> : <Copy size={15} />}
              <span>{copiedId ? 'Copied' : 'Copy user ID'}</span>
            </button>
            <button
              type="button"
              className="glassBtn dangerBtn"
              onClick={() => {
                setIsAccountMenuOpen(false);
                logout();
              }}
            >
              <LogOut size={15} />
              <span>Log out</span>
            </button>
          </div>
        </>
      )}

      {/* AUTHENTICATION MODAL */}
      <AuthModal />

      {/* MAIN CONTAINER */}
      {!isAuthenticated || activeTab === 'home' || activeTab === 'overview' ? (
        /* HOME / LANDING PAGE */
        <main style={{ flex: 1, width: '100%' }}>
          <HeroLandingPage 
            onGetStarted={() => selectTab('matchmaker')}
          />
        </main>
      ) : (
        /* AUTHENTICATED USER: CENTERED DASHBOARD */
        <main style={{ flex: 1, width: '100%', paddingBottom: '60px', position: 'relative' }}>
          {/* CENTERED MAIN CONTENT AREA */}
          <div className="dashboardCenteredContainer">
            <div style={{ width: '100%', maxWidth: '1060px' }}>
              {activeTab === 'profile' && (
                <ProfileHub onRetakeDna={() => selectTab('matchmaker')} />
              )}

              {activeTab === 'matchmaker' && (
                <MatchmakerDashboard 
                  onNavigateTab={selectTab}
                  onOpenChat={handleOpenChat}
                />
              )}

              {activeTab === 'friends' && (
                <FriendsHub onOpenChat={handleOpenChat} />
              )}

              {activeTab === 'squads' && (
                <SquadsHub onOpenSquadChat={handleOpenChat} />
              )}

              {activeTab === 'news' && (
                <NewsHub />
              )}

              {activeTab === 'admin' && isAdmin && (
                <AdminDashboard />
              )}
            </div>
          </div>
        </main>
      )}

      {/* REAL-TIME CHAT DOCK */}
      <ChatDrawer
        activeChatTarget={activeChatTarget}
        onCloseTarget={() => setActiveChatTarget(null)}
      />
    </div>
  );
}

export default App;
