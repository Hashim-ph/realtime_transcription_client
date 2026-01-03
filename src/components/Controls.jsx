export default function Controls({ localStream }) {
  const toggle = type => {
    localStream.getTracks()
      .filter(t => t.kind === type)
      .forEach(t => (t.enabled = !t.enabled));
  };

  return (
    <div className="fixed bottom-4 w-full flex justify-center gap-4">
      <button onClick={() => toggle("audio")}>Mic</button>
      <button onClick={() => toggle("video")}>Cam</button>
    </div>
  );
}
