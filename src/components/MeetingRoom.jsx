import { useEffect, useRef, useState } from "react";
import { socket } from "../socket";
import VideoGrid from "./VideoGrid";
import Controls from "./Controls";

const ICE_CONFIG = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
};

export default function MeetingRoom({ roomId }) {
    console.log(roomId);
    
  const localVideoRef = useRef(null);
  const peersRef = useRef({});

  const [localStream, setLocalStream] = useState(null);
  const [remoteStreams, setRemoteStreams] = useState([]);
  const [joined, setJoined] = useState(false);

  async function joinMeeting() {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true
    });

    setLocalStream(stream);
    setJoined(true);
  }

  useEffect(() => {
    if (!localStream) return;

    localVideoRef.current.srcObject = localStream;

    socket.emit("join-room", roomId);

    socket.on("existing-users", users => {
      users.forEach(id => createPeer(id, localStream));
    });

    socket.on("user-joined", id => {
      createPeer(id, localStream);
    });

    socket.on("signal", handleSignal);

    socket.on("user-left", id => {
      peersRef.current[id]?.close();
      delete peersRef.current[id];
      setRemoteStreams(s => s.filter(r => r.id !== id));
    });

    return () => socket.disconnect();
  }, [localStream]);

  function createPeer(socketId, stream) {
    const pc = new RTCPeerConnection(ICE_CONFIG);
    peersRef.current[socketId] = pc;

    stream.getTracks().forEach(track =>
      pc.addTrack(track, stream)
    );

    pc.ontrack = e => {
      setRemoteStreams(prev => {
        if (prev.find(r => r.id === socketId)) return prev;
        return [...prev, { id: socketId, stream: e.streams[0] }];
      });
    };

    pc.onicecandidate = e => {
      if (e.candidate) {
        socket.emit("signal", {
          target: socketId,
          data: { candidate: e.candidate }
        });
      }
    };

    pc.createOffer().then(offer => {
      pc.setLocalDescription(offer);
      socket.emit("signal", {
        target: socketId,
        data: { sdp: offer }
      });
    });
  }

  async function handleSignal({ from, data }) {
    let pc = peersRef.current[from];

    if (!pc) {
      pc = new RTCPeerConnection(ICE_CONFIG);
      peersRef.current[from] = pc;

      localStream.getTracks().forEach(track =>
        pc.addTrack(track, localStream)
      );

      pc.ontrack = e => {
        setRemoteStreams(prev => [
          ...prev,
          { id: from, stream: e.streams[0] }
        ]);
      };

      pc.onicecandidate = e => {
        if (e.candidate) {
          socket.emit("signal", {
            target: from,
            data: { candidate: e.candidate }
          });
        }
      };
    }

    if (data.sdp) {
      await pc.setRemoteDescription(data.sdp);
      if (data.sdp.type === "offer") {
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit("signal", {
          target: from,
          data: { sdp: answer }
        });
      }
    }

    if (data.candidate) {
      await pc.addIceCandidate(data.candidate);
    }
  }

  if (!joined) {
    return (
      <div className="h-screen flex items-center justify-center">
        <button
          onClick={joinMeeting}
          className="px-6 py-3 bg-blue-600 text-white rounded"
        >
          Join Meeting
        </button>
      </div>
    );
  }
console.log(remoteStreams,'remote streams');

  return (
    <>
      <VideoGrid
        localVideoRef={localVideoRef}
        remoteStreams={remoteStreams}
      />
      <Controls localStream={localStream} />
    </>
  );
}
