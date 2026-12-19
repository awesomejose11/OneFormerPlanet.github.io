const MAINTENANCE_MODE = true; // site go boom boom 

if (MAINTENANCE_MODE) {
  const maintenanceStyles = document.createElement('style');
  maintenanceStyles.textContent = `
    html, body {
      min-height: 100%;
      margin: 0 !important;
      background: #121a20 !important;
    }
    .maintenance-body {
      box-sizing: border-box;
      display: grid !important;
      min-height: 100vh;
      place-items: center;
      padding: 24px;
      color: #f3f1e9 !important;
      font-family:Caveat, 'Cav', serif !important;
      text-align: left !important;
      background:
        radial-gradient(ellipse at 50% 110%, rgba(73, 110, 75, .28), transparent 55%),
        #121a20 !important;
    }
    .maintenance-panel {
      width: min(100%, 620px);
      padding: clamp(24px, 6vw, 56px);
      border: 1px solid rgba(243, 241, 233, .18);
      border-top: 4px solid #ff3300;
      background: rgba(22, 32, 37, .88);
      box-shadow: 0 24px 80px rgba(0, 0, 0, .28);
    }
    .maintenance-kicker {
      margin: 0 0 28px;
      color: #dc7d78;
      font: 700 .75rem/1.4 Arial, sans-serif;
      letter-spacing: .12em;
      text-transform: uppercase;
    }
    .maintenance-panel h1 {
      max-width: 12ch;
      margin: 0 0 18px;
      font-size: clamp(2.5rem, 9vw, 4.5rem);
      font-weight: 400;
      line-height: .98;
    }
    .maintenance-message {
      max-width: 48ch;
      margin: 0;
      color: #c5ceca;
      font: 1rem/1.7 Arial, sans-serif;
    }
    .maintenance-status {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 36px;
      padding-top: 18px;
      border-top: 1px solid rgba(243, 241, 233, .14);
      color: #f3f1e9;
      font: 700 .8rem/1.4 Arial, sans-serif;
    }
    .maintenance-status::before {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #cc2727;
      content: '';
    }
    @media (prefers-reduced-motion: no-preference) {
      .maintenance-panel { animation: maintenance-arrive 500ms ease-out both; }
      @keyframes maintenance-arrive {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    }
  `;
  document.head.append(maintenanceStyles);
  document.documentElement.style.visibility = 'hidden';

  document.addEventListener('DOMContentLoaded', () => {
    document.title = 'Site Closed for Maintenance';
    document.body.className = 'maintenance-body';
    document.body.innerHTML = `
      <main class="maintenance-panel">
        <p class="maintenance-kicker">Oh no! OneformerPlanet crashed into another celestial body!</p>
        <h1>Site Closed.</h1>
        <p class="maintenance-message">This site is closed while I prepare it for some QoL improvements, tied to a major update!. The site will reopen in January 2027, but wait.. we need to ressurect OneFormerPlanet first!.</p>
        <p class="maintenance-status">Maintenance in progress</p>
      </main>
    `;
    document.documentElement.style.visibility = 'visible';
  }, { once: true });
}