'use client';

import { useEffect, useRef, useState } from 'react';

const MOBILE_QUERY = '(max-width: 767px)'; // below the md breakpoint
export const MOBILE_HERO_VIDEO = '/video/mobile_hero.mp4';

interface Props {
  /** tablet and desktop video */
  src: string;
  /** phone video (defaults to /video/mobile_hero.mp4) */
  mobileSrc?: string;
}

/** Hero background video: the mobile file below 768px, the desktop file above (only one downloads) */
const ResponsiveHeroVideo = ({ src, mobileSrc = MOBILE_HERO_VIDEO }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState<string | null>(null);

  // pick the video for the screen size, and switch it when the screen crosses the breakpoint
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const update = () => setCurrent(mql.matches ? mobileSrc : src);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [src, mobileSrc]);

  // load and play the new file whenever it changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !current) return;
    video.muted = true; // required for autoplay on iOS / Chrome
    video.load();
    video.play().catch(() => undefined);
  }, [current]);

  return (
    <video
      ref={videoRef}
      className="lp:h-[960px]! absolute top-0 left-0 h-full w-full object-cover object-center md:h-[650px] lg:h-[700px]"
      src={current ?? undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true">
      Your browser does not support the video tag.
    </video>
  );
};

export default ResponsiveHeroVideo;
