type ResearchVideoProps = {
  video: { src: string; poster?: string; alt: string };
};

export function ResearchVideo({ video }: ResearchVideoProps) {
  return (
    <div className="detail-media-inline">
      <video
        className="project-video"
        controls
        muted
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.alt}
      >
        <source src={video.src} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  );
}
