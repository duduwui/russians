import { useEffect, useRef } from 'react';

const VIDEO_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4b73c700-3112-4c07-bd48-0af2893dff7c.mp4';
const POSTER_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0bf7409c-9fa2-4bef-a49d-34903dcc91ad.png';

export default function SpaceBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;

    const play = () => {
      if (v.paused) {
        const p = v.play();
        if (p && p.catch) p.catch(() => {});
      }
    };

    play();
    v.addEventListener('canplay', play);
    const onVisibility = () => {
      if (!document.hidden) play();
    };
    document.addEventListener('visibilitychange', onVisibility);
    ['pointerdown', 'touchstart', 'scroll'].forEach((ev) => {
      window.addEventListener(ev, play, { once: true, passive: true });
    });

    return () => {
      v.removeEventListener('canplay', play);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="sky"
      aria-hidden="true"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={POSTER_URL}
      src={VIDEO_URL}
    />
  );
}
