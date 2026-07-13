import React, { useEffect, useState } from 'react';
import { Language } from '../types';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  light?: boolean;
  currentLang?: Language;
}

const brandTranslations = {
  name: {
    ru: "АЗАМАТ СУЛТАНОВ",
    en: "AZAMAT SULTANOV",
    uz: "AZAMAT SULTANOV",
    tr: "AZAMAT SULTANOV",
    zh: "AZAMAT SULTANOV",
  },
  subtitle: {
    ru: "ЗАМОРОЗКА ЯГОД • ЭКСПОРТ",
    en: "FROZEN BERRIES • EXPORT",
    uz: "MUZLATILGAN MEVALAR • EKSPORT",
    tr: "DONDURULMUŞ MEYVE • İHRACAT",
    zh: "冷冻浆果 • 优质出口",
  }
};

export default function Logo({ 
  className = '', 
  size = 'md', 
  showText = true, 
  light = false,
  currentLang = 'ru'
}: LogoProps) {
  
  const [customSvg, setCustomSvg] = useState<string | null>(null);

  useEffect(() => {
    // Read from localStorage
    const loadCustomLogo = () => {
      try {
        const stored = localStorage.getItem('sultanov_custom_logo_svg');
        if (stored && stored.includes('<svg')) {
          setCustomSvg(stored);
        } else {
          setCustomSvg(null);
        }
      } catch (e) {
        console.error('Failed to load custom logo', e);
      }
    };

    loadCustomLogo();

    // Listen for storage changes from other tabs or same-tab dispatch events
    const handleStorageChange = () => {
      loadCustomLogo();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('sultanov_logo_updated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('sultanov_logo_updated', handleStorageChange);
    };
  }, []);

  const textName = brandTranslations.name[currentLang] || brandTranslations.name.ru;
  const textSub = brandTranslations.subtitle[currentLang] || brandTranslations.subtitle.ru;

  const customDimensions = {
    sm: 'h-9 w-auto',
    md: 'h-12 w-auto',
    lg: 'h-48 w-auto',
    xl: 'h-64 w-auto',
  };

  const customTextSizes = {
    sm: 'text-sm font-black tracking-[0.14em]',
    md: 'text-lg font-black tracking-[0.16em]',
  };

  // Render Custom SVG from ChatGPT/User if present
  if (customSvg) {
    if (size === 'sm' || size === 'md') {
      return (
        <div className={`flex items-center gap-3.5 select-none ${className}`} id="brand-logo-custom-horizontal">
          <div 
            className={`${customDimensions[size]} flex items-center justify-center [&>svg]:h-full [&>svg]:w-auto`}
            dangerouslySetInnerHTML={{ __html: customSvg }}
          />
          {showText && (
            <div className="flex flex-col leading-none">
              <span
                className={`${customTextSizes[size]} font-sans uppercase ${
                  light ? 'text-white' : 'text-slate-100'
                }`}
              >
                {textName}
              </span>
              <span
                className={`text-[8px] sm:text-[9.5px] font-mono uppercase tracking-[0.34em] ${
                  light ? 'text-rose-400' : 'text-rose-500'
                } font-bold mt-1.5`}
              >
                {textSub}
              </span>
            </div>
          )}
        </div>
      );
    }

    // Large layout for Hero/Branding preview
    return (
      <div className={`flex flex-col items-center justify-center select-none text-center ${className}`} id="brand-logo-custom-large">
        <div 
          className={`${customDimensions[size]} max-w-full flex items-center justify-center [&>svg]:h-full [&>svg]:w-auto`}
          dangerouslySetInnerHTML={{ __html: customSvg }}
        />
        {showText && (
          <div className="flex flex-col items-center mt-4">
            <span
              className="text-lg font-black tracking-[0.16em] font-sans uppercase text-slate-100"
            >
              {textName}
            </span>
            <span
              className="text-[9.5px] font-mono uppercase tracking-[0.34em] text-rose-500 font-bold mt-1.5"
            >
              {textSub}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Render full, gorgeous brand-aligned vertical masterpiece for large sizes (lg / xl)
  if (size === 'lg' || size === 'xl') {
    const containerClasses = size === 'xl' ? 'max-w-[420px] w-full' : 'max-w-[280px] w-full';
    
    return (
      <div className={`flex flex-col items-center justify-center select-none text-center ${containerClasses} ${className}`} id="brand-logo-large">
        <svg
          className="w-full h-auto filter drop-shadow-2xl transition-all duration-700 hover:scale-[1.03]"
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Background Atmosphere Radial Glow */}
            <radialGradient id="bgGlow" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#0f172a" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
            </radialGradient>

            {/* Earth Radial Sphere Shading */}
            <radialGradient id="earthSphere" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="60%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>

            {/* Earth Atmosphere Edge Glow */}
            <linearGradient id="earthAtmosphere" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
            </linearGradient>

            {/* Premium Metallic Silver/Chrome Gradient */}
            <linearGradient id="chromeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="25%" stopColor="#cbd5e1" />
              <stop offset="45%" stopColor="#64748b" />
              <stop offset="50%" stopColor="#475569" />
              <stop offset="55%" stopColor="#94a3b8" />
              <stop offset="80%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            {/* Silver Highlight bevel */}
            <linearGradient id="chromeHighlight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#cbd5e1" stopOpacity="0.5" />
              <stop offset="70%" stopColor="#475569" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
            </linearGradient>

            {/* Glossy Red Raspberry/Cherry Drupelet Gradient */}
            <radialGradient id="raspberryGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ff758f" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>

            {/* Blackberry Dark Drupelet Gradient */}
            <radialGradient id="blackberryGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="40%" stopColor="#1e1b4b" />
              <stop offset="85%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020208" />
            </radialGradient>

            {/* Glossy Cherry Radial Gradient */}
            <radialGradient id="cherryGrad" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="15%" stopColor="#e11d48" />
              <stop offset="55%" stopColor="#9f1239" />
              <stop offset="100%" stopColor="#4c0519" />
            </radialGradient>

            {/* Frosted Blueberry Gradient */}
            <radialGradient id="blueberryGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#93c5fd" />
              <stop offset="45%" stopColor="#3b82f6" />
              <stop offset="80%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>

            {/* Strawberry Body Gradient */}
            <radialGradient id="strawberryGrad" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ff4d6d" />
              <stop offset="60%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </radialGradient>

            {/* Green Leaf Gradient */}
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>

            {/* Gold Highlight Gradient */}
            <linearGradient id="premiumGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff1d0" />
              <stop offset="50%" stopColor="#e6c173" />
              <stop offset="100%" stopColor="#c59b4e" />
            </linearGradient>
          </defs>

          {/* Ambient Background Glow */}
          <circle cx="250" cy="200" r="210" fill="url(#bgGlow)" pointerEvents="none" />

          {/* ==================== 1. EARTH GLOBE LAYER ==================== */}
          <g id="earth-globe" transform="translate(10, 0)">
            {/* Base Globe Sphere */}
            <circle cx="300" cy="190" r="95" fill="url(#earthSphere)" />
            
            {/* Atmosphere Halo Glow */}
            <circle cx="300" cy="190" r="95" stroke="url(#earthAtmosphere)" strokeWidth="3" fill="none" opacity="0.8" />

            {/* Grid Meridians & Parallels */}
            <g stroke="#38bdf8" strokeWidth="0.5" fill="none" opacity="0.18">
              {/* Parallels */}
              <path d="M207 170 Q300 190 393 170" />
              <path d="M205 190 Q300 215 395 190" />
              <path d="M213 215 Q300 240 387 215" />
              <path d="M228 140 Q300 155 372 140" />
              
              {/* Meridians */}
              <path d="M300 95 Q260 190 300 285" />
              <path d="M300 95 Q310 190 300 285" />
              <path d="M300 95 Q350 190 300 285" />
              <path d="M300 95 Q210 190 300 285" />
            </g>

            {/* Stylized Continent Silhouettes (Central Asia & Eurasia region) */}
            <g fill="#0ea5e9" opacity="0.25" stroke="#22d3ee" strokeWidth="0.75">
              {/* Abstract landmass representation around Kyrgyzstan coordinates */}
              <path d="M220 150 C240 130 280 120 310 135 C325 142 340 135 360 145 C380 155 390 175 385 195 C380 215 365 235 345 245 C320 255 285 240 265 248 C245 255 235 240 225 220 C215 200 210 170 220 150 Z" />
              {/* Sub-continent blobs for depth */}
              <path d="M280 105 C295 100 320 98 340 102 C350 105 340 115 320 118 Z" />
              <path d="M365 210 C380 215 390 230 388 245 C380 250 375 235 365 210 Z" />
            </g>

            {/* Batken Kyrgyzstan Glow Pinpoint */}
            <g transform="translate(305, 185)">
              {/* Pulsing beacon circles */}
              <circle cx="0" cy="0" r="14" fill="#06b6d4" opacity="0.15" className="animate-ping" style={{ transformOrigin: 'center', animationDuration: '3s' }} />
              <circle cx="0" cy="0" r="6" fill="#22d3ee" opacity="0.4" />
              
              {/* Teardrop flag pin */}
              <path d="M0 0 L5 -18 C10 -30 -10 -30 -5 -18 Z" fill="#e11d48" stroke="#ffffff" strokeWidth="1" />
              
              {/* Kyrgyzstan Flag motif inside pinhead (glowing sun) */}
              <circle cx="-0.5" cy="-21" r="5" fill="#f59e0b" />
              {/* Crossed lines representation */}
              <path d="M-2.5 -21 L1.5 -21 M-0.5 -23 L-0.5 -19" stroke="#e11d48" strokeWidth="0.75" />
            </g>
          </g>

          {/* ==================== 2. INTRICATE SNOWFLAKE ON LEFT ==================== */}
          <g id="left-snowflake" stroke="url(#chromeGrad)" strokeWidth="2.2" strokeLinecap="round" opacity="0.9">
            {/* Center-point at approx (125, 215) */}
            {/* Ray 1: Left */}
            <path d="M125 215 L70 215" />
            <path d="M95 215 L90 205" />
            <path d="M95 215 L90 225" />
            <path d="M82 215 L75 207" />
            <path d="M82 215 L75 223" />

            {/* Ray 2: Top-Left */}
            <path d="M125 215 L85 175" />
            <path d="M105 195 L97 188" />
            <path d="M105 195 L102 205" />
            <path d="M94 184 L86 177" />
            <path d="M94 184 L91 194" />

            {/* Ray 3: Bottom-Left */}
            <path d="M125 215 L85 255" />
            <path d="M105 235 L102 225" />
            <path d="M105 235 L97 242" />
            <path d="M94 246 L91 236" />
            <path d="M94 246 L86 253" />

            {/* Ray 4: Top-ish diagonal */}
            <path d="M125 215 L105 155" />
            <path d="M115 185 L107 178" />
            <path d="M115 185 L118 195" />

            {/* Ray 5: Bottom-ish diagonal */}
            <path d="M125 215 L105 275" />
            <path d="M115 245 L118 235" />
            <path d="M115 245 L107 252" />
          </g>

          {/* ==================== 3. MAJESTIC SILVER "А" LAYER ==================== */}
          <g id="majestic-a">
            {/* Outer Left Blade Leg of "A" (Chiseled bevel blocks) */}
            {/* Left face (brighter metallic) */}
            <path 
              d="M225 55 L105 310 L138 310 L225 125 Z" 
              fill="url(#chromeGrad)" 
            />
            {/* Right/inner bevel highlight */}
            <path 
              d="M225 125 L138 310 L168 310 L225 145 Z" 
              fill="url(#chromeHighlight)" 
              opacity="0.85"
            />

            {/* Golden Core accent line on left leg to symbolize IP premium status */}
            <path 
              d="M225 90 L152 260" 
              stroke="url(#premiumGold)" 
              strokeWidth="1.5" 
              opacity="0.4"
            />

            {/* Right Swooping Crescent Ring forming the letter "A" right leg and wrapping base */}
            <path 
              d="M225 55 C275 120 325 175 325 245 C325 312 265 345 220 345 C150 345 130 315 130 315 L146 296 C146 296 168 326 220 326 C285 326 305 295 305 245 C305 190 262 135 225 125 Z" 
              fill="url(#chromeGrad)" 
            />
            <path 
              d="M225 55 C275 120 325 175 325 245 C325 312 265 345 220 345 C150 345 130 315 130 315 L146 296 C146 296 168 326 220 326 C285 326 305 295 305 245 C305 190 262 135 225 125 Z" 
              fill="url(#chromeHighlight)" 
              opacity="0.6"
            />

            {/* Sharp triangle cutout inner space */}
            <path 
              d="M225 115 L188 230 L232 230 Z" 
              fill="#030712" 
              opacity="0.15"
            />

            {/* Horizontal Crossbar of "A" */}
            <path 
              d="M164 235 L242 235 L236 248 L170 248 Z" 
              fill="url(#chromeGrad)" 
            />
            <path 
              d="M164 235 L242 235 L236 248 L170 248 Z" 
              fill="url(#chromeHighlight)" 
              opacity="0.7"
            />
          </g>

          {/* ==================== 4. PREMIUM FROZEN BERRIES ==================== */}
          <g id="nestled-berries">
            
            {/* Mint Leaf (Left background) */}
            <g transform="translate(150, 275) rotate(-15)">
              <path 
                d="M0 25 C-15 15 -18 -5 5 0 C20 3 22 20 0 25 Z" 
                fill="url(#leafGrad)" 
                stroke="#10b981" 
                strokeWidth="0.75" 
              />
              {/* Leaf rib lines */}
              <path d="M0 25 C3 12 5 3 5 0" stroke="#059669" strokeWidth="1" fill="none" />
              <path d="M3 16 C10 15 12 10 12 10" stroke="#059669" strokeWidth="0.75" fill="none" />
              <path d="M2 9 C8 8 10 4 10 4" stroke="#059669" strokeWidth="0.75" fill="none" />
              <path d="M-3 18 C-8 16 -12 13 -12 13" stroke="#059669" strokeWidth="0.75" fill="none" />
            </g>

            {/* BLACKBERRY (Composed of interlocking shiny drupelets) */}
            <g id="berry-blackberry" transform="translate(202, 280)">
              {/* Background shadow layer */}
              <circle cx="10" cy="10" r="18" fill="#020205" opacity="0.5" filter="blur(2px)" />
              {/* Drupelets overlapping */}
              <circle cx="2" cy="2" r="6" fill="url(#blackberryGrad)" />
              <circle cx="10" cy="0" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="17" cy="3" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="21" cy="9" r="6" fill="url(#blackberryGrad)" />
              <circle cx="18" cy="16" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="11" cy="20" r="6" fill="url(#blackberryGrad)" />
              <circle cx="3" cy="18" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="-1" cy="11" r="5.5" fill="url(#blackberryGrad)" />
              
              {/* Inner Ring Drupelets */}
              <circle cx="5" cy="7" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="12" cy="6" r="6" fill="url(#blackberryGrad)" />
              <circle cx="14" cy="12" r="5.5" fill="url(#blackberryGrad)" />
              <circle cx="7" cy="14" r="6" fill="url(#blackberryGrad)" />
              <circle cx="10" cy="10" r="6.5" fill="url(#blackberryGrad)" />
              
              {/* Highlight sparkles on each drupelet to make them look wet & frozen */}
              <circle cx="10" cy="10" r="1.5" fill="#e2e8f0" opacity="0.6" />
              <circle cx="14" cy="12" r="1" fill="#e2e8f0" opacity="0.5" />
              <circle cx="5" cy="7" r="1" fill="#e2e8f0" opacity="0.5" />
              <circle cx="11" cy="20" r="1.2" fill="#cbd5e1" opacity="0.4" />
              <circle cx="17" cy="3" r="1.2" fill="#cbd5e1" opacity="0.4" />
            </g>

            {/* CHERRY STEM */}
            <path 
              d="M285 295 C285 240 270 215 242 225" 
              stroke="#78350f" 
              strokeWidth="1.8" 
              strokeLinecap="round" 
              fill="none" 
            />

            {/* RED RASPBERRY (Overlap of bright pinkish red glossy gems) */}
            <g id="berry-raspberry" transform="translate(254, 250)">
              <circle cx="10" cy="12" r="20" fill="#4c0519" opacity="0.4" filter="blur(3px)" />
              
              {/* Outer Layer */}
              <circle cx="1" cy="6" r="6" fill="url(#raspberryGrad)" />
              <circle cx="8" cy="1" r="6" fill="url(#raspberryGrad)" />
              <circle cx="16" cy="3" r="6" fill="url(#raspberryGrad)" />
              <circle cx="21" cy="9" r="6.5" fill="url(#raspberryGrad)" />
              <circle cx="20" cy="17" r="6" fill="url(#raspberryGrad)" />
              <circle cx="15" cy="23" r="6" fill="url(#raspberryGrad)" />
              <circle cx="7" cy="24" r="6" fill="url(#raspberryGrad)" />
              <circle cx="0" cy="19" r="6.5" fill="url(#raspberryGrad)" />
              <circle cx="-3" cy="12" r="6" fill="url(#raspberryGrad)" />

              {/* Middle Ring */}
              <circle cx="4" cy="11" r="6" fill="url(#raspberryGrad)" />
              <circle cx="10" cy="8" r="6.5" fill="url(#raspberryGrad)" />
              <circle cx="15" cy="12" r="6" fill="url(#raspberryGrad)" />
              <circle cx="12" cy="18" r="6" fill="url(#raspberryGrad)" />
              <circle cx="5" cy="18" r="6.5" fill="url(#raspberryGrad)" />
              
              {/* Core Cap */}
              <circle cx="9" cy="13" r="7.5" fill="url(#raspberryGrad)" />
              
              {/* Drupelet micro-points */}
              <circle cx="9" cy="13" r="1.5" fill="#ffe4e6" opacity="0.75" />
              <circle cx="10" cy="8" r="1.2" fill="#ffe4e6" opacity="0.6" />
              <circle cx="4" cy="11" r="1.2" fill="#ffe4e6" opacity="0.6" />
              <circle cx="15" cy="12" r="1.2" fill="#ffe4e6" opacity="0.6" />
              <circle cx="12" cy="18" r="1.2" fill="#ffe4e6" opacity="0.6" />
            </g>

            {/* BLUEBERRY (Large frosted dusty sphere) */}
            <g id="berry-blueberry" transform="translate(242, 298)">
              {/* Blueberry shadow */}
              <circle cx="10" cy="10" r="18" fill="#020617" opacity="0.4" filter="blur(2px)" />
              {/* Main Sphere */}
              <circle cx="10" cy="10" r="18" fill="url(#blueberryGrad)" />
              
              {/* Crown Blossom crown on top */}
              <g stroke="#1e3a8a" strokeWidth="1" fill="#0f172a" transform="translate(10, 1) scale(0.8)">
                <path d="M-6 0 L-2 -5 L0 -1 L2 -5 L6 0 L3 4 L-3 4 Z" />
                <circle cx="0" cy="1" r="2.5" fill="#172554" />
              </g>

              {/* Translucent Frost overlay curve */}
              <path 
                d="M-5 13 C-5 19 3 26 12 26 C20 26 26 20 26 13 C26 11 25 15 20 19 C15 23 4 23 -1 18 C-4 15 -5 13 -5 13 Z" 
                fill="#93c5fd" 
                opacity="0.35" 
              />
              {/* Shiny reflection */}
              <ellipse cx="6" cy="7" rx="3" ry="1.5" fill="#ffffff" opacity="0.5" transform="rotate(-25 6 7)" />
            </g>

            {/* SWEET CHERRY (Deep burgundy glossy globe) */}
            <g id="berry-cherry" transform="translate(288, 290)">
              {/* Shadow */}
              <circle cx="10" cy="10" r="19" fill="#1e000a" opacity="0.45" filter="blur(3px)" />
              {/* Main Sphere */}
              <circle cx="10" cy="10" r="18.5" fill="url(#cherryGrad)" />
              
              {/* Hyper glossy curved white reflect */}
              <ellipse cx="5" cy="5" rx="4" ry="2" fill="#ffffff" opacity="0.85" transform="rotate(-30 5 5)" />
              <ellipse cx="14" cy="14" rx="2" ry="1" fill="#fecdd3" opacity="0.25" />
            </g>

            {/* STRAWBERRY (Glossy textured heart shape) */}
            <g id="berry-strawberry" transform="translate(308, 252)">
              {/* Shadow */}
              <path d="M12 2 C22 2 28 14 18 24 L12 30 L6 24 C-4 14 2 2 12 2 Z" fill="#310005" opacity="0.4" filter="blur(3px)" />
              
              {/* Strawberry Core Body */}
              <path d="M12 2 C22 2 28 14 18 24 L12 30 L6 24 C-4 14 2 2 12 2 Z" fill="url(#strawberryGrad)" />
              
              {/* Leafy Green Cap on Top */}
              <path d="M12 3 L8 -3 L10 1 L6 -1 L9 3 L12 1 L15 3 L18 -1 L14 1 L16 -3 L12 3 Z" fill="#059669" stroke="#047857" strokeWidth="0.5" />
              
              {/* Golden seeds list */}
              <g fill="#fef08a" opacity="0.85">
                <circle cx="8" cy="8" r="0.8" />
                <circle cx="12" cy="7" r="0.8" />
                <circle cx="16" cy="8" r="0.8" />
                <circle cx="6" cy="13" r="0.8" />
                <circle cx="10" cy="12" r="0.8" />
                <circle cx="14" cy="12" r="0.8" />
                <circle cx="18" cy="13" r="0.8" />
                <circle cx="8" cy="18" r="0.8" />
                <circle cx="12" cy="17" r="0.8" />
                <circle cx="16" cy="18" r="0.8" />
                <circle cx="10" cy="22" r="0.8" />
                <circle cx="14" cy="22" r="0.8" />
                <circle cx="12" cy="26" r="0.7" />
              </g>

              {/* Main Gloss Highlight */}
              <path d="M5 10 C4 7 7 4 11 3 C9 4 6 7 6 10 Z" fill="#ffffff" opacity="0.5" />
            </g>

          </g>

          {/* ==================== 5. INTEGRATED BRAND TYPOGRAPHY ==================== */}
          {/* Main Brand Title: "АЗАМАТ СУЛТАНОВ" (or dynamic Latin translation) */}
          <text
            x="250"
            y="400"
            textAnchor="middle"
            fill="url(#chromeGrad)"
            className="font-sans"
            style={{
              fontSize: '29px',
              fontWeight: 900,
              letterSpacing: '0.14em',
              filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.8))'
            }}
          >
            {textName}
          </text>

          {/* Elegant Divider Line with Central Snowflake */}
          <g id="typography-divider">
            {/* Left Line */}
            <line x1="80" y1="422" x2="230" y2="422" stroke="url(#chromeGrad)" strokeWidth="1" opacity="0.5" />
            
            {/* Small center snowflake */}
            <g transform="translate(250, 422) scale(0.8)" stroke="url(#chromeGrad)" strokeWidth="1.5" strokeLinecap="round">
              <line x1="0" y1="-8" x2="0" y2="8" />
              <line x1="-8" y1="0" x2="8" y2="0" />
              <line x1="-5.6" y1="-5.6" x2="5.6" y2="5.6" />
              <line x1="-5.6" y1="5.6" x2="5.6" y2="-5.6" />
            </g>

            {/* Right Line */}
            <line x1="270" y1="422" x2="420" y2="422" stroke="url(#chromeGrad)" strokeWidth="1" opacity="0.5" />
          </g>

          {/* Subtitle: "ЗАМОРОЗКА ЯГОД • ЭКСПОРТ" (or dynamic translated equivalent) */}
          <text
            x="250"
            y="450"
            textAnchor="middle"
            fill="#38bdf8"
            className="font-mono"
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.52em',
              opacity: 0.9,
              filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.5))'
            }}
          >
            {textSub}
          </text>

          {/* Three Mini Icons at the bottom footer */}
          <g id="bottom-icon-bar" transform="translate(0, 465)" opacity="0.75">
            {/* Left Icon: Snowflake */}
            <g transform="translate(190, 10) scale(0.8)" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" fill="none">
              <line x1="0" y1="-8" x2="0" y2="8" />
              <line x1="-8" y1="0" x2="8" y2="0" />
              <line x1="-5.6" y1="-5.6" x2="5.6" y2="5.6" />
              <line x1="-5.6" y1="5.6" x2="5.6" y2="-5.6" />
            </g>

            {/* Left Vertical Divider */}
            <line x1="220" y1="10" x2="220" y2="26" stroke="#475569" strokeWidth="1" />

            {/* Center Icon: Strawberry outline */}
            <g transform="translate(250, 18) scale(0.9)" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M0 -9 C4 -9 7 -5 5 2 C3 5 0 7 0 7 C0 7 -3 5 -5 2 C-7 -5 -4 -9 0 -9 Z" />
              <path d="M-2 -9 L0 -7 L2 -9" />
            </g>

            {/* Right Vertical Divider */}
            <line x1="280" y1="10" x2="280" y2="26" stroke="#475569" strokeWidth="1" />

            {/* Right Icon: Delivery Cargo Truck outline */}
            <g transform="translate(302, 10) scale(0.95)" stroke="#cbd5e1" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect x="0" y="2" width="12" height="9" rx="1" />
              <path d="M12 5 L16 5 L16 8 L12 11 Z" />
              <circle cx="3" cy="13" r="1.5" fill="#0f172a" />
              <circle cx="10" cy="13" r="1.5" fill="#0f172a" />
            </g>
          </g>

        </svg>
      </div>
    );
  }

  // Horizontal layout for smaller sizes (sm / md)
  const dimensions = {
    sm: 'h-9 w-9',
    md: 'h-12 w-12',
  };

  const textSizes = {
    sm: 'text-sm font-black tracking-[0.14em]',
    md: 'text-lg font-black tracking-[0.16em]',
  };

  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`} id="brand-logo-horizontal">
      <svg
        className={`${dimensions[size as 'sm' | 'md']} filter drop-shadow-md transition-all duration-500 hover:scale-105`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chromeGradSm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#cbd5e1" />
            <stop offset="70%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="berryGradSm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff758f" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
          <radialGradient id="globeGradSm" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>

        {/* Mini Globe backing */}
        <circle cx="65" cy="45" r="28" fill="url(#globeGradSm)" stroke="#0ea5e9" strokeWidth="0.5" opacity="0.8" />
        {/* Globe Grid lines simplified */}
        <path d="M41 40 Q65 52 89 40 M43 50 Q65 62 87 50 M65 17 Q53 45 65 73 M65 17 Q77 45 65 73" stroke="#22d3ee" strokeWidth="0.5" fill="none" opacity="0.25" />

        {/* Batken location dot */}
        <circle cx="68" cy="42" r="2.5" fill="#e11d48" />
        <circle cx="68" cy="42" r="1.5" fill="#f59e0b" />

        {/* Mini Silver 'A' */}
        <path d="M42 12 L15 75 L24 75 L42 32 Z" fill="url(#chromeGradSm)" />
        <path d="M42 12 C55 28 68 45 68 62 C68 78 55 85 42 85 C28 85 24 78 24 78 L28 73 C28 73 33 80 42 80 C52 80 61 72 61 62 C61 48 51 32 42 12 Z" fill="url(#chromeGradSm)" />
        <path d="M28 58 L48 58 L46 63 L30 63 Z" fill="url(#chromeGradSm)" />

        {/* Simplified Berries huddled */}
        <circle cx="44" cy="68" r="5" fill="url(#berryGradSm)" />
        <circle cx="53" cy="74" r="5" fill="#0f172a" stroke="#3b82f6" strokeWidth="1" /> {/* Blueberry */}
        <circle cx="36" cy="73" r="4.5" fill="#1e1b4b" /> {/* Blackberry */}

        {/* Small ice crystal flakes growing out of the left */}
        <g stroke="#38bdf8" strokeWidth="1" opacity="0.8">
          <line x1="20" y1="40" x2="8" y2="40" />
          <line x1="14" y1="40" x2="10" y2="36" />
          <line x1="14" y1="40" x2="10" y2="44" />
          
          <line x1="23" y1="28" x2="13" y2="18" />
          <line x1="25" y1="52" x2="15" y2="62" />
        </g>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`${textSizes[size as 'sm' | 'md']} font-sans uppercase ${
              light ? 'text-white' : 'text-slate-100'
            }`}
          >
            {textName}
          </span>
          <span
            className={`text-[8px] sm:text-[9.5px] font-mono uppercase tracking-[0.34em] ${
              light ? 'text-rose-400' : 'text-rose-500'
            } font-bold mt-1.5`}
          >
            {textSub}
          </span>
        </div>
      )}
    </div>
  );
}
