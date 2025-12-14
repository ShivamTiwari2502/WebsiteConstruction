import React, { useState, useEffect } from 'react';
import { Wrench, Hammer, HardHat, Sparkles } from 'lucide-react';

export default function UnderConstructionII() {
  const [mounted, setMounted] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6 md:p-8 lg:p-12 overflow-hidden relative cursor-none">
      {/* Custom cursor */}
      <div 
        className="fixed w-8 h-8 border-2 border-yellow-400 rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-100"
        style={{ 
          left: `${cursorPos.x}px`, 
          top: `${cursorPos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="absolute inset-0 bg-yellow-400/30 rounded-full animate-ping" />
      </div>
      
      <div 
        className="fixed w-2 h-2 bg-yellow-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{ 
          left: `${cursorPos.x}px`, 
          top: `${cursorPos.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] bg-purple-500/30 rounded-full blur-3xl -top-1/4 -left-1/4 animate-pulse" />
        <div className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] bg-blue-500/30 rounded-full blur-3xl -bottom-1/4 -right-1/4 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-pink-500/30 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid overlay for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

      {/* Main content */}
      <div className={`relative z-10 text-center transition-all duration-1000 max-w-7xl mx-auto w-full ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Decorative sparkles */}
        <div className="absolute -top-12 lg:-top-16 left-1/4 animate-spin-slow hidden lg:block">
          <Sparkles className="w-8 h-8 lg:w-12 lg:h-12 text-yellow-400/40" />
        </div>
        <div className="absolute -bottom-12 lg:-bottom-16 right-1/4 animate-spin-slow hidden lg:block" style={{ animationDelay: '1s' }}>
          <Sparkles className="w-8 h-8 lg:w-12 lg:h-12 text-purple-400/40" />
        </div>

        {/* Animated icons */}
        <div className="flex justify-center gap-4 md:gap-8 lg:gap-12 mb-8 md:mb-12 lg:mb-14">
          <div className="animate-bounce cursor-pointer" style={{ animationDelay: '0s', animationDuration: '2s' }}>
            <div className="bg-gradient-to-br from-yellow-400/20 to-orange-400/20 p-3 md:p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-yellow-400/30 hover:scale-110 transition-transform duration-300">
              <Wrench className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 text-yellow-400" />
            </div>
          </div>
          <div className="animate-bounce cursor-pointer" style={{ animationDelay: '0.3s', animationDuration: '2s' }}>
            <div className="bg-gradient-to-br from-orange-400/20 to-red-400/20 p-3 md:p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-orange-400/30 hover:scale-110 transition-transform duration-300">
              <HardHat className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 text-orange-400" />
            </div>
          </div>
          <div className="animate-bounce cursor-pointer" style={{ animationDelay: '0.6s', animationDuration: '2s' }}>
            <div className="bg-gradient-to-br from-yellow-400/20 to-orange-400/20 p-3 md:p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-yellow-400/30 hover:scale-110 transition-transform duration-300">
              <Hammer className="w-8 h-8 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Main heading with enhanced styling */}
        <div className="mb-6 md:mb-8 lg:mb-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 md:mb-4 lg:mb-5 tracking-tight leading-tight px-4">
            <span className="inline-block animate-pulse">The</span>{' '}
            <span className="inline-block bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-300 bg-clip-text text-transparent animate-pulse bg-[length:200%_auto] animate-gradient" style={{ animationDelay: '0.2s' }}>
              BrandVD Communications
            </span>{' '}
            <span className="inline-block animate-pulse" style={{ animationDelay: '0.4s' }}>is</span>
          </h1>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-pulse bg-[length:200%_auto] animate-gradient px-4" style={{ animationDelay: '0.6s' }}>
            Under Construction
          </h2>
        </div>

        {/* Subtitle with better desktop sizing */}
        <p className="text-gray-300 text-lg md:text-xl lg:text-2xl xl:text-3xl mb-8 md:mb-10 lg:mb-12 max-w-3xl mx-auto px-4 font-light leading-relaxed">
          We're building something <span className="text-yellow-400 font-semibold">amazing</span>. Stay tuned!
        </p>

        {/* Enhanced loading bar */}
        <div className="max-w-2xl mx-auto px-4 mb-10 md:mb-12 lg:mb-16">
          <div className="h-2 md:h-3 lg:h-4 bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm shadow-lg border border-gray-600/30">
            <div className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-full animate-[loading_2s_ease-in-out_infinite] shadow-[0_0_20px_rgba(251,191,36,0.5)]" />
          </div>
          <p className="text-gray-400 text-xs md:text-sm lg:text-base mt-3 md:mt-4 animate-pulse">Loading excellence...</p>
        </div>

        {/* Status indicators */}
        <div className="grid grid-cols-3 gap-3 md:gap-4 lg:gap-6 xl:gap-8 max-w-4xl mx-auto px-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 lg:p-6 border border-white/10 hover:border-yellow-400/30 transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-yellow-400 mb-1 md:mb-2">95%</div>
            <div className="text-gray-400 text-xs md:text-sm lg:text-base">Complete</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 lg:p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-purple-400 mb-1 md:mb-2">24/7</div>
            <div className="text-gray-400 text-xs md:text-sm lg:text-base">Working</div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 md:p-4 lg:p-6 border border-white/10 hover:border-pink-400/30 transition-all duration-300 hover:scale-105 cursor-pointer">
            <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-pink-400 mb-1 md:mb-2">1 Jan 2026</div>
            <div className="text-gray-400 text-xs md:text-sm lg:text-base">Launch</div>
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 lg:w-2 lg:h-2 bg-white/40 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes loading {
          0%, 100% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}