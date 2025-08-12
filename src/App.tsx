import { StyledLiveChatExample } from './Agent'
import { Agent } from 'live-agent'

function App() {
  return (
    <Agent.Provider config={{
      autoReconnect: false,
      reconnectDelay: 1000,
      wsUrl: "ws://localhost:8000/ws",
      actionCallbacks: {
        "navigate-url": (data) => console.log(data)
      }
    }}>
      <StyledLiveChatExample />
    </Agent.Provider>
  )
}

export default App
