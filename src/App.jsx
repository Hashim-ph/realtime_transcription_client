import './App.css'
import MeetingRoom from './components/MeetingRoom'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <h1>Realtime Transcription & Translation App</h1>
      <MeetingRoom roomId="test-room-1"/>
    </>
  )
}

export default App
