import { useEffect, useRef, useState } from "react";

const PLAYLIST = [
  { id: "UmeDGuQQDK4", start: 20 },
  { id: "KlK5PfN-k6o", start: 20 },
  { id: "b6Bbn4pdopU", start: 20 },
];

export default function BGMusic({ ready }) {
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const [apiLoaded, setApiLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const initRef = useRef(false);

  // Load YouTube IFrame API
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setApiLoaded(true);
      return;
    }

    const existing = document.getElementById("yt-iframe-api");
    if (existing) {
      const check = setInterval(() => {
        if (window.YT && window.YT.Player) {
          setApiLoaded(true);
          clearInterval(check);
        }
      }, 100);
      return () => clearInterval(check);
    }

    const tag = document.createElement("script");
    tag.id = "yt-iframe-api";
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);

    window.onYouTubeIframeAPIReady = () => setApiLoaded(true);

    return () => { delete window.onYouTubeIframeAPIReady; };
  }, []);

  // Initialize player
  useEffect(() => {
    if (!apiLoaded || !ready || initRef.current || !containerRef.current) return;
    initRef.current = true;

    const firstTrack = PLAYLIST[0];

    const player = new window.YT.Player(containerRef.current, {
      height: "1",
      width: "1",
      videoId: firstTrack.id,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        loop: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        showinfo: 0,
        start: firstTrack.start,
        origin: window.location.origin,
      },
      events: {
        onReady: (e) => {
          e.target.setVolume(40);
          e.target.seekTo(firstTrack.start, true);
          e.target.playVideo();
          setIsPlaying(true);
        },
        onStateChange: (e) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            setIsPlaying(true);
          }
          if (e.data === window.YT.PlayerState.ENDED) {
            playNextTrack();
          }
        },
        onError: () => {
          playNextTrack();
        },
      },
    });

    playerRef.current = player;

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [apiLoaded, ready]);

  const playNextTrack = () => {
    setCurrentTrack((prev) => {
      const next = (prev + 1) % PLAYLIST.length;
      const nextTrack = PLAYLIST[next];
      if (playerRef.current && playerRef.current.loadVideoById) {
        playerRef.current.loadVideoById({
          videoId: nextTrack.id,
          startSeconds: nextTrack.start,
        });
      }
      return next;
    });
  };

  return (
    <>
      <div
        ref={containerRef}
        className="fixed pointer-events-none"
        style={{
          width: 1,
          height: 1,
          opacity: 0,
          position: "fixed",
          top: -9999,
          left: -9999,
          zIndex: -1,
        }}
      />

      {isPlaying && (
        <div className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 flex items-center gap-1.5 opacity-25 hover:opacity-50 transition-opacity duration-700">
          <div className="flex items-end gap-[2px] h-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-[2px] bg-burgundy-400/50 rounded-full"
                style={{
                  animation: `eqBar${i} 0.8s ease-in-out ${i * 0.15}s infinite alternate`,
                }}
              />
            ))}
          </div>

          <style>{`
            @keyframes eqBar0 { 0% { height: 35%; } 100% { height: 90%; } }
            @keyframes eqBar1 { 0% { height: 50%; } 100% { height: 100%; } }
            @keyframes eqBar2 { 0% { height: 25%; } 100% { height: 75%; } }
          `}</style>
        </div>
      )}
    </>
  );
}