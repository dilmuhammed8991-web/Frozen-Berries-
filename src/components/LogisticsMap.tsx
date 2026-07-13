import React, { useState, useEffect, useRef } from 'react';
import { getTranslation } from '../translations';
import { Language } from '../types';
import { Truck, ThermometerSnowflake, FileCheck, Anchor, MapPin, Milestone, Map as MapIcon, Globe } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== '';

const KADAMJAY_HUB = { lat: 40.1292, lng: 71.7225 };

interface ExportDestination {
  id: string;
  name: string;
  cityName: string;
  transitTime: string;
  temp: string;
  minVol: string;
  customs: string;
  // SVG coordinates for mapping
  cx: number;
  cy: number;
  cities: { name: string; lat: number; lng: number }[];
  mapCenter: { lat: number; lng: number };
  mapZoom: number;
}

interface LogisticsMapProps {
  currentLang: Language;
}

function MapCameraController({ center, zoom }: { center: { lat: number; lng: number }; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo(center);
    map.setZoom(zoom);
  }, [map, center, zoom]);

  return null;
}

function MapPolyline({ path, strokeColor = '#f43f5e', strokeWeight = 3, strokeOpacity = 0.8 }: {
  path: google.maps.LatLngLiteral[];
  strokeColor?: string;
  strokeWeight?: number;
  strokeOpacity?: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !window.google) return;

    const polyline = new window.google.maps.Polyline({
      path,
      strokeColor,
      strokeWeight,
      strokeOpacity,
      geodesic: true,
      map
    });

    return () => {
      polyline.setMap(null);
    };
  }, [map, path, strokeColor, strokeWeight, strokeOpacity]);

  return null;
}

interface DGisMapProps {
  center: { lat: number; lng: number };
  zoom: number;
  cities: { name: string; lat: number; lng: number }[];
}

export function DGisMap({ center, zoom, cities }: DGisMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylinesRef = useRef<any[]>([]);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const src = 'https://mapgl.2gis.com/api/js/v1';
    let script = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement;

    if (script) {
      if ((window as any).mapgl) {
        setScriptLoaded(true);
      } else {
        const handleLoad = () => setScriptLoaded(true);
        script.addEventListener('load', handleLoad);
        return () => {
          script.removeEventListener('load', handleLoad);
        };
      }
      return;
    }

    script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => setScriptLoaded(true);
    script.onerror = () => setLoadError(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!scriptLoaded || !containerRef.current || !(window as any).mapgl) return;

    if (mapRef.current) {
      mapRef.current.destroy();
      mapRef.current = null;
    }

    try {
      const mapgl = (window as any).mapgl;
      const mapInstance = new mapgl.Map(containerRef.current, {
        center: [center.lng, center.lat],
        zoom: zoom,
        key: 'bfd8892d-949e-4f11-92b0-8f6bdf69a531', // public demo key
        style: 'c080b0c5-deeb-416b-9c58-bcbde5c9676e', // cool default mapgl style
        zoomControl: false,
      });

      mapRef.current = mapInstance;

      return () => {
        if (mapRef.current) {
          mapRef.current.destroy();
          mapRef.current = null;
        }
      };
    } catch (e) {
      console.error('Error creating 2GIS map:', e);
    }
  }, [scriptLoaded]);

  useEffect(() => {
    const mapInstance = mapRef.current;
    if (!mapInstance || !(window as any).mapgl) return;

    mapInstance.setCenter([center.lng, center.lat]);
    mapInstance.setZoom(zoom);

    markersRef.current.forEach(m => {
      try { m.destroy(); } catch(e) {}
    });
    markersRef.current = [];

    polylinesRef.current.forEach(p => {
      try { p.destroy(); } catch(e) {}
    });
    polylinesRef.current = [];

    const mapgl = (window as any).mapgl;

    try {
      // Central Hub Marker (Kadamjay KG)
      const hubMarker = new mapgl.Marker(mapInstance, {
        coordinates: [71.7225, 40.1292],
        label: {
          text: 'KADAMJAY (KG)',
          offset: [0, -25],
          style: {
            color: '#f59e0b',
            fontSize: 12,
            fontWeight: 'bold',
          }
        }
      });
      markersRef.current.push(hubMarker);

      cities.forEach(city => {
        const cityMarker = new mapgl.Marker(mapInstance, {
          coordinates: [city.lng, city.lat],
          label: {
            text: city.name,
            offset: [0, -20],
            style: {
              color: '#f43f5e',
              fontSize: 11,
              fontWeight: 'bold',
            }
          }
        });
        markersRef.current.push(cityMarker);

        const polyline = new mapgl.Polyline(mapInstance, {
          coordinates: [
            [71.7225, 40.1292],
            [city.lng, city.lat]
          ],
          width: 3,
          color: '#f43f5e',
        });
        polylinesRef.current.push(polyline);
      });
    } catch (err) {
      console.error('Error drawing elements on 2GIS map:', err);
    }
  }, [center, zoom, cities, scriptLoaded]);

  if (loadError) {
    return (
      <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center text-center p-6 text-slate-400">
        <p className="font-semibold text-rose-400 mb-2">Не удалось загрузить 2ГИС карту</p>
        <p className="text-xs">Проверьте подключение к сети или обновите страницу</p>
      </div>
    );
  }

  if (!scriptLoaded) {
    return (
      <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center text-center p-6">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-rose-500 mb-4"></div>
        <p className="text-xs text-slate-400">Загрузка интерактивной карты 2ГИС...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-800">
      <div ref={containerRef} className="w-full h-full" style={{ minHeight: '100%' }} />
      <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-mono text-emerald-400 border border-emerald-950/40 flex items-center gap-1.5 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>2GIS Live</span>
      </div>
    </div>
  );
}

export default function LogisticsMap({ currentLang }: LogisticsMapProps) {
  const [selectedDest, setSelectedDest] = useState<string>('ru');
  const [mapMode, setMapMode] = useState<'vector' | 'google' | '2gis'>(hasValidKey ? 'google' : '2gis');
  const [showKeyInstructions, setShowKeyInstructions] = useState(!hasValidKey && mapMode === 'google');

  const destinations: Record<string, ExportDestination> = {
    ru: {
      id: 'ru',
      name: currentLang === 'ru' ? 'Российская Федерация' : currentLang === 'zh' ? '俄罗斯联邦' : currentLang === 'uz' ? 'Rossiya' : currentLang === 'tr' ? 'Rusya' : 'Russian Federation',
      cityName: currentLang === 'ru' ? 'Москва, Новосибирск, Екатеринбург' : currentLang === 'zh' ? '莫斯科、叶卡捷琳堡、新西伯利亚' : 'Moscow, Yekaterinburg, Novosibirsk',
      transitTime: currentLang === 'ru' ? '4 – 7 дней' : currentLang === 'zh' ? '4 – 7 天' : currentLang === 'uz' ? '4 – 7 kun' : currentLang === 'tr' ? '4 – 7 gün' : '4 – 7 days',
      temp: 'Strictly -18°C ... -22°C (IQF)',
      minVol: currentLang === 'ru' ? 'от 5 тонн' : currentLang === 'zh' ? '5 吨起' : currentLang === 'uz' ? '5 tonnadan' : currentLang === 'tr' ? '5 tondan' : 'from 5 tons',
      customs: currentLang === 'ru' ? 'Полный пакет ЕАЭС, фитосертификаты' : currentLang === 'zh' ? '欧亚经济联盟(EAEU)完整文件包、植物检疫证书' : 'EAEU complete package, phytosanitary certificates',
      cx: 180,
      cy: 60,
      cities: [
        { name: currentLang === 'ru' ? 'Москва' : currentLang === 'zh' ? '莫斯科' : 'Moscow', lat: 55.7558, lng: 37.6173 },
        { name: currentLang === 'ru' ? 'Екатеринбург' : currentLang === 'zh' ? '叶卡捷琳堡' : 'Yekaterinburg', lat: 56.8389, lng: 60.6057 },
        { name: currentLang === 'ru' ? 'Новосибирск' : currentLang === 'zh' ? '新西伯利亚' : 'Novosibirsk', lat: 55.0084, lng: 82.9357 }
      ],
      mapCenter: { lat: 48.0, lng: 60.0 },
      mapZoom: 4
    },
    uz: {
      id: 'uz',
      name: currentLang === 'ru' ? 'Республика Узбекистан' : currentLang === 'zh' ? '乌兹别克斯坦共和国' : currentLang === 'uz' ? 'O\'zbekiston' : currentLang === 'tr' ? 'Özbekistan' : 'Republic of Uzbekistan',
      cityName: currentLang === 'ru' ? 'Ташкент, Фергана, Самарканд' : currentLang === 'zh' ? '塔什干、费尔干纳、撒马尔罕' : 'Tashkent, Fergana, Samarkand',
      transitTime: currentLang === 'ru' ? '1 – 2 дня' : currentLang === 'zh' ? '1 – 2 天' : currentLang === 'uz' ? '1 – 2 kun' : currentLang === 'tr' ? '1 – 2 gün' : '1 – 2 days',
      temp: 'Strictly -18°C',
      minVol: currentLang === 'ru' ? 'от 1-3 тонн' : currentLang === 'zh' ? '1-3 吨起' : currentLang === 'uz' ? '1-3 tonnadan' : currentLang === 'tr' ? '1-3 tondan' : 'from 1-3 tons',
      customs: currentLang === 'ru' ? 'Соглашения СНГ, фитосанитарный контроль' : currentLang === 'zh' ? '独联体协定、植物卫生和检验控制' : 'CIS export protocols, phytosanitary release',
      cx: 320,
      cy: 220,
      cities: [
        { name: currentLang === 'ru' ? 'Ташкент' : currentLang === 'zh' ? '塔什干' : 'Tashkent', lat: 41.2995, lng: 69.2401 },
        { name: currentLang === 'ru' ? 'Самарканд' : currentLang === 'zh' ? '撒马尔罕' : 'Samarkand', lat: 39.6270, lng: 66.9750 },
        { name: currentLang === 'ru' ? 'Фергана' : currentLang === 'zh' ? '费尔干纳' : 'Fergana', lat: 40.3864, lng: 71.7864 }
      ],
      mapCenter: { lat: 40.5, lng: 69.5 },
      mapZoom: 6
    },
    kz: {
      id: 'kz',
      name: currentLang === 'ru' ? 'Республика Казахстан' : currentLang === 'zh' ? '哈萨克斯坦共和国' : currentLang === 'uz' ? 'Qozog\'iston' : currentLang === 'tr' ? 'Kazakistan' : 'Republic of Kazakhstan',
      cityName: currentLang === 'ru' ? 'Алматы, Астана, Шымкент' : currentLang === 'zh' ? '阿拉木图、阿斯塔纳、奇姆肯特' : 'Almaty, Astana, Shymkent',
      transitTime: currentLang === 'ru' ? '2 – 3 дня' : currentLang === 'zh' ? '2 – 3 天' : currentLang === 'uz' ? '2 – 3 kun' : currentLang === 'tr' ? '2 – 3 gün' : '2 – 3 days',
      temp: 'Strictly -18°C',
      minVol: currentLang === 'ru' ? 'от 3 тонн' : currentLang === 'zh' ? '3 吨起' : currentLang === 'uz' ? '3 tonnadan' : currentLang === 'tr' ? '3 tondan' : 'from 3 tons',
      customs: currentLang === 'ru' ? 'Без таможенных пошлин (ЕАЭС)' : currentLang === 'zh' ? '免关税自由过境（欧亚经济联盟）' : 'Customs free (EAEU border free)',
      cx: 480,
      cy: 140,
      cities: [
        { name: currentLang === 'ru' ? 'Алматы' : currentLang === 'zh' ? '阿拉木图' : 'Almaty', lat: 43.2389, lng: 76.8897 },
        { name: currentLang === 'ru' ? 'Астана' : currentLang === 'zh' ? '阿斯塔纳' : 'Astana', lat: 51.1605, lng: 71.4272 },
        { name: currentLang === 'ru' ? 'Шымкент' : currentLang === 'zh' ? '奇姆肯特' : 'Shymkent', lat: 42.3249, lng: 69.5973 }
      ],
      mapCenter: { lat: 45.0, lng: 72.0 },
      mapZoom: 5
    },
    tr: {
      id: 'tr',
      name: currentLang === 'ru' ? 'Турецкая Республика' : currentLang === 'zh' ? '土耳其共和国' : currentLang === 'uz' ? 'Turkiya' : currentLang === 'tr' ? 'Türkiye Cumhuriyeti' : 'Republic of Turkey',
      cityName: currentLang === 'ru' ? 'Стамбул, Анкара, порты Черного моря' : currentLang === 'zh' ? '伊斯坦布尔、安卡拉、黑海港口' : 'Istanbul, Ankara, Izmir',
      transitTime: currentLang === 'ru' ? '6 – 8 дней' : currentLang === 'zh' ? '6 – 8 天' : currentLang === 'uz' ? '6 – 8 kun' : currentLang === 'tr' ? '6 – 8 gün' : '6 – 8 days',
      temp: 'Strictly -18°C ... -20°C',
      minVol: currentLang === 'ru' ? 'от 10 тонн (рефрижератор)' : currentLang === 'zh' ? '10 吨起 (冷藏集装箱运输)' : currentLang === 'uz' ? '10 tonnadan' : currentLang === 'tr' ? '10 tondan' : 'from 10 tons (reefer)',
      customs: currentLang === 'ru' ? 'Фитосанитарный сертификат, TIR Carnet' : currentLang === 'zh' ? '植物检疫证书、TIR国际公路运输证' : 'Phytosanitary certificate, TIR Carnet compliance',
      cx: 80,
      cy: 240,
      cities: [
        { name: currentLang === 'ru' ? 'Стамбул' : currentLang === 'zh' ? '伊斯坦布尔' : 'Istanbul', lat: 41.0082, lng: 28.9784 },
        { name: currentLang === 'ru' ? 'Анкара' : currentLang === 'zh' ? '安卡拉' : 'Ankara', lat: 39.9334, lng: 32.8597 }
      ],
      mapCenter: { lat: 40.5, lng: 50.0 },
      mapZoom: 4
    }
  };

  const active = destinations[selectedDest];

  const renderKeyInstructions = () => {
    return (
      <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md p-6 flex flex-col justify-center items-center text-center z-30 overflow-y-auto">
        <div className="max-w-md space-y-4">
          <h4 className="text-xl font-extrabold text-white flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-rose-500 animate-bounce" />
            <span>Google Maps API Key Required</span>
          </h4>
          <p className="text-sm text-slate-400 leading-relaxed">
            {currentLang === 'ru' 
              ? 'Чтобы увидеть интерактивную 3D-карту логистики на реальной карте Google, необходимо настроить API Ключ.' 
              : 'To view the real-time logistics routes on an interactive Google Map, you need to configure your API key.'}
          </p>
          
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-left space-y-3 font-sans">
            <p className="text-xs text-slate-300 font-semibold">
              <strong>Step 1:</strong>{' '}
              <a 
                href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                {currentLang === 'ru' ? 'Получить API Ключ Google Maps' : 'Get a Google Maps API Key'}
              </a>
            </p>
            <p className="text-xs text-slate-300">
              <strong>Step 2:</strong> {currentLang === 'ru' ? 'Добавьте ключ в Секреты AI Studio:' : 'Add your key as a secret in AI Studio:'}
            </p>
            <ul className="text-[11px] text-slate-400 list-disc pl-5 space-y-1">
              <li>{currentLang === 'ru' ? 'Нажмите на иконку шестеренки (Settings) в верхнем правом углу' : 'Open Settings (⚙️ gear icon, top-right corner)'}</li>
              <li>{currentLang === 'ru' ? 'Выберите раздел "Secrets"' : 'Select Secrets'}</li>
              <li>{currentLang === 'ru' ? 'Введите имя секрета: ' : 'Type '}<code className="text-rose-400 bg-slate-950 px-1 py-0.5 rounded font-mono font-bold">GOOGLE_MAPS_PLATFORM_KEY</code></li>
              <li>{currentLang === 'ru' ? 'Вставьте ваш скопированный API ключ и нажмите Enter' : 'Paste your API key and press Enter'}</li>
            </ul>
          </div>
          
          <p className="text-xs text-emerald-400 font-medium">
            ✨ {currentLang === 'ru' ? 'Приложение пересоберется автоматически - перезагрузка не требуется!' : 'The app rebuilds automatically - no page reload needed!'}
          </p>

          <div className="flex gap-4 justify-center pt-2">
            <button
              onClick={() => {
                setMapMode('vector');
                setShowKeyInstructions(false);
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-slate-300 transition-all"
            >
              {currentLang === 'ru' ? 'Назад к Векторной карте' : 'Back to Vector Map'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-slate-900 py-24 border-b border-slate-800" id="logistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            {getTranslation('logistics.title', currentLang)}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {getTranslation('logistics.subtitle', currentLang)}
          </p>
        </div>

        {/* Interactive Layout: Map on top/left, Info Card on bottom/right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Custom Regional Route Visualizer (SVG or Google Map) */}
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-inner relative overflow-hidden">
            
            {/* Header with Title and Map Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 z-10 relative">
              <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 rounded-full px-3 py-1.5 text-xs text-rose-400 font-mono font-bold uppercase tracking-wider w-fit">
                <Milestone className="h-4 w-4" />
                <span>{currentLang === 'ru' ? 'Интерактивная карта логистики' : currentLang === 'zh' ? '互动式运输路线图' : 'Interactive Transit Map'}</span>
              </div>
              
              {/* Map View Mode Toggler */}
              <div className="flex gap-1 bg-slate-900/90 border border-slate-800 rounded-xl p-1 w-fit self-end sm:self-auto">
                <button
                  onClick={() => {
                    setMapMode('vector');
                    setShowKeyInstructions(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                    mapMode === 'vector'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{currentLang === 'ru' ? 'Схема' : 'Vector'}</span>
                </button>
                <button
                  onClick={() => {
                    setMapMode('2gis');
                    setShowKeyInstructions(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                    mapMode === '2gis'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  <span>2GIS</span>
                </button>
                <button
                  onClick={() => {
                    setMapMode('google');
                    if (!hasValidKey) {
                      setShowKeyInstructions(true);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                    mapMode === 'google'
                      ? 'bg-rose-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  <span>Google Map</span>
                </button>
              </div>
            </div>

            {/* Map Container */}
            <div className="w-full h-80 sm:h-96 relative mt-2 rounded-2xl overflow-hidden border border-slate-800/60">
              
              {mapMode === '2gis' ? (
                <DGisMap center={active.mapCenter} zoom={active.mapZoom} cities={active.cities} />
              ) : mapMode === 'google' ? (
                hasValidKey ? (
                  <APIProvider apiKey={API_KEY} version="weekly">
                    <Map
                      defaultCenter={active.mapCenter}
                      defaultZoom={active.mapZoom}
                      mapId="DEMO_MAP_ID"
                      gestureHandling="greedy"
                      disableDefaultUI={true}
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <MapCameraController center={active.mapCenter} zoom={active.mapZoom} />
                      
                      {/* Central Hub Marker */}
                      <AdvancedMarker position={KADAMJAY_HUB} title="Kadamjay Hub (KG)">
                        <Pin background="#f59e0b" borderColor="#ffffff" glyphColor="#ffffff" scale={1.2} />
                      </AdvancedMarker>

                      {/* Destination City Markers and Polylines */}
                      {active.cities.map((city, idx) => (
                        <React.Fragment key={idx}>
                          <AdvancedMarker position={{ lat: city.lat, lng: city.lng }} title={city.name}>
                            <Pin background="#f43f5e" borderColor="#ffffff" glyphColor="#ffffff" scale={1.0} />
                          </AdvancedMarker>
                          <MapPolyline path={[KADAMJAY_HUB, { lat: city.lat, lng: city.lng }]} />
                        </React.Fragment>
                      ))}
                    </Map>
                  </APIProvider>
                ) : (
                  <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-800">
                    <iframe
                      title="Google Map Frame"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        active.cities && active.cities[0]
                          ? `${active.cities[0].name}, ${active.name}`
                          : 'Kadamjay, Kyrgyzstan'
                      )}&t=m&z=${active.mapZoom + 2}&ie=UTF8&iwloc=&output=embed`}
                      className="w-full h-full bg-slate-900 border-0"
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-mono text-cyan-400 border border-cyan-950/40 flex items-center gap-1.5 z-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      <span>Google Maps Frame</span>
                    </div>
                  </div>
                )
              ) : (
                <>
                  {/* Background Map Details */}
                  <svg viewBox="0 0 600 350" className="w-full h-full text-slate-800 bg-slate-950" xmlns="http://www.w3.org/2000/svg">
                    {/* Decorative Grid */}
                    <defs>
                      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" opacity="0.4" />
                      </pattern>
                      <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 2 L 8 5 L 0 8 z" fill="#38bdf8" />
                      </marker>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Country outlines - Abstract simplified map borders */}
                    {/* Turkey */}
                    <path d="M 20 200 Q 50 180 110 210 Q 130 250 80 270 Q 30 250 20 200 Z" fill="#1e293b" opacity="0.3" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Russia Area */}
                    <path d="M 100 20 Q 300 10 500 15 Q 550 80 400 90 Q 200 95 100 20 Z" fill="#1e293b" opacity="0.3" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Kazakhstan */}
                    <path d="M 300 100 Q 450 80 550 120 Q 520 180 420 190 Q 350 160 300 100 Z" fill="#1e293b" opacity="0.3" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
                    {/* Uzbekistan */}
                    <path d="M 230 180 Q 290 170 340 190 Q 320 250 250 230 Q 210 200 230 180 Z" fill="#1e293b" opacity="0.3" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />

                    {/* Route lines from Kadamjay */}
                    {/* to Russia */}
                    <path
                      d="M 380 240 Q 250 140 180 60"
                      fill="none"
                      stroke={selectedDest === 'ru' ? '#f43f5e' : '#475569'}
                      strokeWidth={selectedDest === 'ru' ? '3' : '1.5'}
                      strokeDasharray="4 4"
                      className={selectedDest === 'ru' ? 'animate-[dash_10s_linear_infinite]' : ''}
                    />
                    
                    {/* to Uzbekistan */}
                    <path
                      d="M 380 240 Q 350 230 320 220"
                      fill="none"
                      stroke={selectedDest === 'uz' ? '#f43f5e' : '#475569'}
                      strokeWidth={selectedDest === 'uz' ? '3' : '1.5'}
                      strokeDasharray="4 4"
                    />

                    {/* to Kazakhstan */}
                    <path
                      d="M 380 240 Q 430 190 480 140"
                      fill="none"
                      stroke={selectedDest === 'kz' ? '#f43f5e' : '#475569'}
                      strokeWidth={selectedDest === 'kz' ? '3' : '1.5'}
                      strokeDasharray="4 4"
                    />

                    {/* to Turkey */}
                    <path
                      d="M 380 240 Q 200 250 80 240"
                      fill="none"
                      stroke={selectedDest === 'tr' ? '#f43f5e' : '#475569'}
                      strokeWidth={selectedDest === 'tr' ? '3' : '1.5'}
                      strokeDasharray="4 4"
                    />

                    {/* Glowing Hub (Kadamjay, Kyrgyzstan) */}
                    <g transform="translate(380, 240)">
                      <circle r="14" fill="#f59e0b" className="animate-ping opacity-25" />
                      <circle r="8" fill="#f59e0b" className="animate-pulse" />
                      <circle r="4" fill="#ffffff" />
                    </g>
                    <text x="395" y="245" fill="#f59e0b" className="text-[11px] font-black tracking-wide uppercase font-mono">
                      KADAMJAY (KG)
                    </text>

                    {/* Destination Nodes */}
                    {Object.values(destinations).map((dest) => {
                      const isCurrent = selectedDest === dest.id;
                      return (
                        <g
                          key={dest.id}
                          transform={`translate(${dest.cx}, ${dest.cy})`}
                          className="cursor-pointer group"
                          onClick={() => setSelectedDest(dest.id)}
                        >
                          <circle
                            r={isCurrent ? '12' : '7'}
                            fill={isCurrent ? '#f43f5e' : '#1e293b'}
                            stroke={isCurrent ? '#ffffff' : '#475569'}
                            strokeWidth="2"
                            className="transition-all duration-300 group-hover:fill-rose-500"
                          />
                          {isCurrent && <circle r="18" fill="none" stroke="#f43f5e" strokeWidth="1" className="animate-ping opacity-50" />}
                          <text
                            y="-15"
                            textAnchor="middle"
                            fill={isCurrent ? '#ffffff' : '#94a3b8'}
                            className={`text-[10px] font-bold tracking-wider uppercase font-sans ${isCurrent ? 'font-black' : ''}`}
                          >
                            {dest.id.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Google Map overlay helper when mapMode is 'google' but key is missing */}
                  {mapMode === 'google' && !hasValidKey && showKeyInstructions && renderKeyInstructions()}
                </>
              )}

            </div>

            {/* Hint Footer inside the Map */}
            <div className="flex justify-between items-center text-xs text-slate-500 pt-4 border-t border-slate-900 mt-2">
              <span>{getTranslation('logistics.hub', currentLang)}</span>
              <span>{mapMode === 'vector' ? (currentLang === 'ru' ? 'Кликните на маркеры стран' : currentLang === 'zh' ? '点击国家标记' : 'Click country markers') : (currentLang === 'ru' ? 'Интерактивная спутниковая карта Google' : 'Interactive live Google Map')}</span>
            </div>

          </div>

          {/* Logistics stats and specs (Right, 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div>
              {/* Destination badge & title */}
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
                <Truck className="h-4.5 w-4.5" />
                <span>{currentLang === 'ru' ? 'Направление экспорта' : currentLang === 'zh' ? '出口目的地' : 'Export Direction'}</span>
              </div>

              {/* Selection Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-slate-900">
                {Object.values(destinations).map((dest) => (
                  <button
                    key={dest.id}
                    onClick={() => setSelectedDest(dest.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all uppercase tracking-wide shrink-0 ${
                      selectedDest === dest.id
                        ? 'bg-rose-950/40 text-rose-400 border border-rose-800/55 shadow'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                    }`}
                  >
                    {dest.id}
                  </button>
                ))}
              </div>

              <h3 className="text-3xl font-black text-white mb-2 leading-tight">
                {active.name}
              </h3>
              
              <div className="flex items-center gap-1.5 text-rose-500 text-sm font-semibold mb-6">
                <MapPin className="h-4 w-4" />
                <span>{active.cityName}</span>
              </div>

              {/* Stats / Specifications */}
              <div className="space-y-4">
                
                {/* Transit time */}
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 shrink-0">
                    <Milestone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                      {currentLang === 'ru' ? 'Время в пути' : currentLang === 'zh' ? '运输时效' : 'Transit Time'}
                    </span>
                    <span className="text-lg font-extrabold text-white">
                      {active.transitTime}
                    </span>
                  </div>
                </div>

                {/* Temperature */}
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-950/40 text-blue-400 border border-blue-800/40 shrink-0">
                    <ThermometerSnowflake className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                      {currentLang === 'ru' ? 'Температурный датчик' : currentLang === 'zh' ? '温度控制感应' : 'Constant Temperature'}
                    </span>
                    <span className="text-base font-extrabold text-slate-200">
                      {active.temp}
                    </span>
                  </div>
                </div>

                {/* Customs Documents */}
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 shrink-0">
                    <FileCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-0.5">
                      {currentLang === 'ru' ? 'Таможенное оформление' : currentLang === 'zh' ? '清关和边检文件' : 'Customs & Clearance'}
                    </span>
                    <span className="text-sm font-semibold text-slate-300">
                      {active.customs}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Min Volume Prompt */}
            <div className="pt-6 border-t border-slate-900 mt-6">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400 font-medium">
                  {currentLang === 'ru' ? 'Минимальная отгрузка:' : currentLang === 'zh' ? '最低起运量:' : 'Minimum delivery:'}
                </span>
                <span className="font-extrabold text-white font-mono text-base px-3 py-1 rounded-full bg-rose-950/40 border border-rose-800/50 text-rose-300">
                  {active.minVol}
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Global Logistics Specs Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 bg-slate-950/60 border border-slate-800/60 p-6 rounded-3xl text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <ThermometerSnowflake className="h-6 w-6 text-cyan-400 shrink-0" />
            <span>{getTranslation('logistics.spec.temp', currentLang)}</span>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck className="h-6 w-6 text-emerald-400 shrink-0" />
            <span>{getTranslation('logistics.spec.docs', currentLang)}</span>
          </div>
          <div className="flex items-center gap-3">
            <Anchor className="h-6 w-6 text-rose-400 shrink-0" />
            <span>{getTranslation('logistics.spec.volume', currentLang)}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
