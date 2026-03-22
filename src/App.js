import React, { useState } from "react";
import "./App.css";
import {
  FaWifi,
  FaBolt,
  FaMobileAlt,
  FaLock,
  FaSyncAlt,
  FaLayerGroup
} from "react-icons/fa";

const features = [
  {
    id: 1,
    icon: <FaWifi />,
    title: "Offline Access",
    description: "Access content without internet using cached data."
  },
  {
    id: 2,
    icon: <FaBolt />,
    title: "Fast Performance",
    description: "Optimized loading using service worker caching."
  },
  {
    id: 3,
    icon: <FaMobileAlt />,
    title: "Installable App",
    description: "Install on device like a native mobile app."
  },
  {
    id: 4,
    icon: <FaLayerGroup />,
    title: "Responsive UI",
    description: "Works smoothly across all devices."
  },
  {
    id: 5,
    icon: <FaLock />,
    title: "Secure",
    description: "Served over HTTPS for secure communication."
  },
  {
    id: 6,
    icon: <FaSyncAlt />,
    title: "Background Sync",
    description: "Sync data automatically when back online."
  }
];

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "container dark" : "container"}>
      
      {/* Header */}
      <div className="header">
        <h1>🚀 Premium PWA</h1>
        <button onClick={() => setDark(!dark)} className="toggle">
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      <p className="subtitle">
        Progressive Web App with Offline Capability & Modern UI
      </p>

      {/* Cards */}
      <div className="grid">
        {features.map((item) => (
          <div className="card" key={item.id}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      {/* Install Button (UI only) */}
      <button className="install-btn">📲 Install App</button>
    </div>
  );
}

export default App;