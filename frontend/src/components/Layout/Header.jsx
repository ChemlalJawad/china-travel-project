export default function Header() {
  return (
    <div className="app-header">
      <div className="header-logo">
        <div className="logo-icon">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="18" fill="url(#logoGrad)" />
            <path
              d="M20 8C13.4 8 8 13.4 8 20s5.4 12 12 12 12-5.4 12-12S26.6 8 20 8zm0 2c2.2 0 4.2.7 5.9 1.9l-1.4 1.4c-1.3-.9-2.8-1.3-4.5-1.3s-3.2.5-4.5 1.3l-1.4-1.4C15.8 10.7 17.8 10 20 10zm-8 10c0-1.7.5-3.2 1.3-4.5l1.4 1.4c-.8 1.1-1.3 2.4-1.3 3.8 0 3.6 2.9 6.6 6.6 6.6s6.6-2.9 6.6-6.6c0-1.4-.5-2.7-1.3-3.8l1.4-1.4c.9 1.3 1.3 2.8 1.3 4.5 0 4.4-3.6 8-8 8s-8-3.6-8-8zm8 4c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"
              fill="white"
            />
            <circle cx="20" cy="20" r="2" fill="white" />
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#dc2626" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="logo-text">
          <span className="logo-main">TravelMap</span>
          <span className="logo-sub">CN + JP</span>
        </div>
      </div>
      <div className="header-badge">2025</div>
    </div>
  );
}
