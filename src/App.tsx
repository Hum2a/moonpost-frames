import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { FeaturedReelSection } from './components/FeaturedReelSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/fx/CustomCursor';
import { PreloaderStamp } from './components/fx/PreloaderStamp';
import { HeroSection } from './components/HeroSection';
import { JsonLd } from './components/JsonLd';
import { Navbar } from './components/Navbar';
import { OriginalsSection } from './components/OriginalsSection';
import { ProcessSection } from './components/ProcessSection';
import { VersusGridSection } from './components/VersusGridSection';
import { VideoLightbox } from './components/VideoLightbox';
import { VIDEOS } from './data/videos';
import { useReducedMotion } from './hooks/useReducedMotion';
import { localVideoSource } from './lib/videoSource';
import type { VideoEntry } from './types/video';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { userCalmMode, setUserCalmMode, reducedMotion } = useReducedMotion();
  const [videos, setVideos] = useState<VideoEntry[]>(VIDEOS);
  const [selectedVideo, setSelectedVideo] = useState<VideoEntry | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Load via swappable adapter so Projects API can replace videos.ts later
  useEffect(() => {
    let mounted = true;
    void localVideoSource.fetchVideos().then((items) => {
      if (mounted) setVideos(items);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Lenis smooth scrolling — disabled when reduced motion / Calm Mode is active,
  // and paused automatically when the browser tab is hidden.
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onLenisScroll);

    let rafId = 0;
    const raf = (time: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!rafId) {
        rafId = window.requestAnimationFrame(raf);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    if (!document.hidden) {
      rafId = window.requestAnimationFrame(raf);
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
    };
  }, [reducedMotion]);

  const featuredVideo = useMemo(() => localVideoSource.getFeaturedVideo(videos), [videos]);
  const originalsCount = useMemo(
    () => videos.filter((v) => v.series === 'originals').length,
    [videos],
  );
  const versusCount = useMemo(
    () => videos.filter((v) => v.series === 'versus').length,
    [videos],
  );

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
        <JsonLd videos={videos} />
        <PreloaderStamp reducedMotion={reducedMotion} />
        <CustomCursor reducedMotion={reducedMotion} />

        <div className="mp-grain relative min-h-screen bg-[#0B0A10] text-[#F7F2E7]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-[#F5B82E] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#0B0A10]"
          >
            Skip to main content
          </a>

          <Navbar
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((v) => !v)}
            reducedMotion={reducedMotion}
            userCalmMode={userCalmMode}
            onToggleCalmMode={() => setUserCalmMode(!userCalmMode)}
          />

          <main id="main-content">
            <HeroSection
              videos={videos}
              reducedMotion={reducedMotion}
              soundEnabled={soundEnabled}
            />

            <FeaturedReelSection
              video={featuredVideo}
              onOpenVideo={setSelectedVideo}
              soundEnabled={soundEnabled}
            />

            <VersusGridSection
              videos={videos}
              onOpenVideo={setSelectedVideo}
              reducedMotion={reducedMotion}
              soundEnabled={soundEnabled}
            />

            <OriginalsSection />

            <ProcessSection reducedMotion={reducedMotion} />

            <AboutSection
              totalVideos={videos.length}
              originalsCount={originalsCount}
              versusCount={versusCount}
            />
          </main>

          <Footer soundEnabled={soundEnabled} />

          <VideoLightbox
            key={selectedVideo?.slug ?? 'closed'}
            video={selectedVideo}
            onClose={() => setSelectedVideo(null)}
          />
        </div>
      </MotionConfig>
  );
}

export default App;
