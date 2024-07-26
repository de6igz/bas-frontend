interface BackgroundVideoProps {
  src: string;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ src }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-screen overflow-hidden z-[-1] bg-black">
      <video
        className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover transform -translate-x-1/2 -translate-y-1/2 opacity-50"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
};
