/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Keyboard,
  X,
  Send,
  Facebook,
  Shield
} from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Updated video source from user upload
  const videoSrc = '/assets/aistudio/________________________1bb8d7a2_b0e206d4.mp4';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    const onEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) return;

      const video = videoRef.current;
      if (!video) return;

      switch (e.code) {
        case 'Space':
        case 'KeyK':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowLeft':
        case 'KeyJ':
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 5);
          break;
        case 'ArrowRight':
        case 'KeyL':
          e.preventDefault();
          video.currentTime = Math.min(duration, video.currentTime + 5);
          break;
        case 'ArrowUp':
          e.preventDefault();
          const newVolUp = Math.min(1, volume + 0.1);
          setVolume(newVolUp);
          video.volume = newVolUp;
          setIsMuted(newVolUp === 0);
          break;
        case 'ArrowDown':
          e.preventDefault();
          const newVolDown = Math.max(0, volume - 0.1);
          setVolume(newVolDown);
          video.volume = newVolDown;
          setIsMuted(newVolDown === 0);
          break;
        case 'KeyM':
          e.preventDefault();
          toggleMute();
          break;
        case 'KeyF':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'Slash':
          if (e.shiftKey) {
            e.preventDefault();
            setShowShortcutsModal(prev => !prev);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, volume, duration]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.log("Playback error:", err));
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const time = parseFloat(e.target.value);
    video.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (videoRef.current) {
      videoRef.current.volume = val;
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    if (isMuted) {
      videoRef.current.volume = volume || 0.5;
      setIsMuted(false);
    } else {
      videoRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
    setShowSpeedMenu(false);
  };

  const toggleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (!document.fullscreenElement) {
      playerContainerRef.current.requestFullscreen().catch(err => {
        console.error("Fullscreen error:", err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-4 md:p-8 select-none overflow-x-hidden relative font-sans"
    >
      {/* Top minimalist header */}
      <header className="absolute top-4 left-6 right-6 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30">
            <Play className="w-4 h-4 fill-white text-white mr-[-1px]" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide">انقضاء الرابطة الوظيفية</h1>
            <p className="text-[11px] text-zinc-400">الدليل الشامل للقانون الإداري</p>
          </div>
        </div>

        <button
          onClick={() => setShowShortcutsModal(true)}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold transition border border-white/10"
          title="اختصارات لوحة المفاتيح (?)"
        >
          <Keyboard className="w-4 h-4 text-red-500" />
          <span className="hidden sm:inline">اختصارات لوحة المفاتيح</span>
        </button>
      </header>

      {/* Main Immersive Wrapper */}
      <div className="w-full max-w-5xl flex flex-col items-center my-auto pt-16 pb-8 gap-4">
        {/* Video Container */}
        <div
          ref={playerContainerRef}
          className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 group flex items-center justify-center"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            className="w-full h-full object-contain cursor-pointer"
            onClick={togglePlay}
            poster="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&auto=format&fit=crop&q=80"
          />

          {/* Center Play Button when paused */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px] cursor-pointer transition"
            >
              <div className="w-20 h-20 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center shadow-2xl shadow-red-600/50 transform hover:scale-110 transition duration-300">
                <Play className="w-8 h-8 fill-white text-white mr-[-2px]" />
              </div>
            </div>
          )}

          {/* Floating Controls Bar */}
          <div
            className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 transition-opacity duration-300 flex flex-col gap-3 ${
              showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Timeline */}
            <div className="relative flex items-center group/slider">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600 hover:h-2.5 transition-all"
              />
            </div>

            <div className="flex items-center justify-between text-white text-sm">
              <div className="flex items-center gap-4">
                <button onClick={togglePlay} className="hover:text-red-500 transition p-1">
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
                </button>
                <div className="flex items-center gap-2 group/vol">
                  <button onClick={toggleMute} className="hover:text-red-500 transition">
                    {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
                  />
                </div>
                <span className="text-xs text-zinc-300 font-mono">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-4">
                {/* Speed Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                    className="text-xs font-bold px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg transition border border-white/10"
                  >
                    {playbackRate}x
                  </button>
                  {showSpeedMenu && (
                    <div className="absolute bottom-full right-0 mb-2 bg-[#181818] border border-white/10 rounded-xl shadow-2xl overflow-hidden py-1 z-50 min-w-[90px]">
                      {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => changePlaybackRate(rate)}
                          className={`w-full text-right px-4 py-1.5 text-xs hover:bg-white/10 transition ${
                            playbackRate === rate ? 'text-red-500 font-bold' : 'text-zinc-300'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button onClick={toggleFullscreen} className="hover:text-red-500 transition p-1">
                  {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Club Info & Social Links Under Video */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#141414] border border-white/10 px-6 py-4 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-amber-600 flex items-center justify-center font-bold text-white shadow-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white tracking-wider uppercase">techlaw</h2>
              <p className="text-xs text-zinc-400">النادي العلمي والقانوني</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://t.me/tech4law0"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#229ED9]/20 hover:bg-[#229ED9] text-[#229ED9] hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition border border-[#229ED9]/30"
            >
              <Send className="w-4 h-4" />
              <span>Telegram</span>
            </a>

            <a
              href="https://web.facebook.com/profile.php?id=61591190642554"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#1877F2]/20 hover:bg-[#1877F2] text-[#1877F2] hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition border border-[#1877F2]/30"
            >
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Modal */}
      {showShortcutsModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#181818] border border-white/10 w-full max-w-md rounded-3xl p-6 space-y-6 shadow-2xl text-right">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Keyboard className="w-5 h-5 text-red-500" />
                <span>اختصارات لوحة المفاتيح</span>
              </h3>
              <button
                onClick={() => setShowShortcutsModal(false)}
                className="text-zinc-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">تشغيل / إيقاف مؤقت</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">Space / K</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">ترجيع 5 ثواني</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">← / J</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">تقديم 5 ثواني</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">→ / L</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">رفع الصوت</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">↑</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">خفض الصوت</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">↓</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                <span className="text-zinc-300">كتم / إلغاء الصوت</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">M</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-zinc-300">ملء الشاشة</span>
                <kbd className="bg-white/10 px-2.5 py-1 rounded-md font-mono text-xs text-red-400 border border-white/10">F</kbd>
              </div>
            </div>

            <button
              onClick={() => setShowShortcutsModal(false)}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded-xl transition shadow-lg shadow-red-600/30 text-sm"
            >
              حسناً
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
