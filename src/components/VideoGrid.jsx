import { useEffect, useRef } from "react";

export default function VideoGrid({ localVideoRef, remoteStreams }) {
  const total = remoteStreams.length + 1;

  const gridCols =
    total <= 2 ? "grid-cols-1" :
    total <= 4 ? "grid-cols-2" :
    total <= 9 ? "grid-cols-3" :
    "grid-cols-4";

  return (
    <div className={`grid ${gridCols} gap-4 p-4`}>
      {/* Local video */}
      <video
        ref={localVideoRef}
        autoPlay
        muted
        playsInline
        className="w-full h-auto rounded bg-black"
      />

      {/* Remote videos */}
      {remoteStreams.map(({ id, stream }) => (
        <RemoteVideo key={id} stream={stream} />
      ))}
    </div>
  );
}

function RemoteVideo({ stream }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <video
      ref={ref}
      autoPlay
      playsInline
      className="w-full h-auto rounded bg-black"
    />
  );
}
