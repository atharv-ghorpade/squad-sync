import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Bot, Users, Shield, Newspaper, ShieldAlert } from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';
import logoImg from '../../assets/logo.png';

const TABS = [
  { id: 'matchmaker', label: 'Matchmaker', icon: Bot },
  { id: 'squads', label: 'Squads', icon: Shield },
  { id: 'friends', label: 'Friends', icon: Users },
  { id: 'news', label: 'News', icon: Newspaper },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'admin', label: 'Admin', icon: ShieldAlert, adminOnly: true },
];

export default function Navbar({ activeTab, onSelectTab, isAccountMenuOpen, onToggleAccountMenu }) {
  const { user, isAuthenticated, isAdmin, openLoginModal, openRegisterModal } = useAuth();
  const userDisplayName = user?.gamer_tag || user?.username || 'Gamer';
  const userInitials = userDisplayName.substring(0, 2).toUpperCase();

  const tabs = TABS.filter((tab) => !tab.adminOnly || isAdmin).map(({ id, label, icon: Icon }) => (
    <button
      key={id}
      type="button"
      className={`navTab ${activeTab === id ? 'active' : ''}`}
      aria-current={activeTab === id ? 'page' : undefined}
      onClick={() => onSelectTab(id)}
    >
      <Icon size={17} />
      <span>{label}</span>
    </button>
  ));

  return (
    <>
    <nav id="navbar">
      <div className="navbarContainer">
        {/* BRAND LOGO */}
        <div 
          className="logo" 
          onClick={() => {
            if (onSelectTab) onSelectTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}
        >
          <img 
            src={logoImg} 
            alt="SquadSync Logo" 
            className="brandLogoImg"
            style={{ width: '32px', height: '32px', objectFit: 'contain' }}
          />
          <h2 style={{ fontSize: '20px', margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: '#ffffff', letterSpacing: '-0.3px' }}>
            Squad<span style={{ color: 'var(--cyan)' }}>Sync</span>
          </h2>
        </div>

      {isAuthenticated && <div className="topNavMenu">{tabs}</div>}

      {/* RIGHT ACTION BUTTONS */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Real-Time Notification Bell */}
            <NotificationDropdown onNavigateTab={onSelectTab} />

            {/* Profile Side Panel Toggle Button */}
            <button
              type="button"
              onClick={onToggleAccountMenu}
              aria-expanded={isAccountMenuOpen}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '12px',
                background: isAccountMenuOpen ? 'rgba(34, 211, 238, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${isAccountMenuOpen ? 'rgba(34, 211, 238, 0.4)' : 'rgba(255, 255, 255, 0.1)'}`,
                color: '#ffffff',
                cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '13px',
                fontWeight: 600,
                transition: 'all 0.2s ease',
              }}
              aria-label="Account menu"
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '7px',
                background: 'linear-gradient(135deg, #22d3ee, #8b5cf6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '11px',
                fontWeight: 800,
                color: '#ffffff',
              }}>
                {userInitials}
              </div>
              <span className="navUserName" style={{ maxWidth: '90px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {userDisplayName}
              </span>
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              className="glassBtn"
              id="loginNavBtn"
              onClick={openLoginModal}
            >
              Login
            </button>
            <button
              type="button"
              className="primaryBtn"
              id="registerNavBtn"
              onClick={openRegisterModal}
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </div>
  </nav>
    {/* Outside #navbar: its backdrop-filter would pin a fixed child to the top bar */}
    {isAuthenticated && <nav className="bottomNav" aria-label="Main">{tabs}</nav>}
    </>
  );
}
