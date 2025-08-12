# Live Agent Chat Example

This project demonstrates how to integrate the [`live-agent`](https://www.npmjs.com/package/live-agent) package into a React application with a styled live chat widget.

The example includes:
- A floating chat button that expands into a full chat interface.
- Character selection before connecting.
- Support for both **text** and **audio** modes.
- Connection status indicators.
- Microphone controls for audio conversations.

---

## 📦 Installation

First, install the `live-agent` package:

```bash
npm install live-agent
# or
yarn add live-agent
```

---

## 📂 Project Structure

```
src/
  ├── Agent.tsx   # Contains the StyledLiveChatExample component
  ├── App.tsx     # Wraps the chat in Agent.Provider
  └── index.tsx   # React entry point
```

---

## 🚀 Usage

### 1. Create the Chat Component (`src/Agent.tsx`)

The `StyledLiveChatExample` component handles:
- Floating button toggle
- Chat UI layout
- Character selection
- Message display
- Input handling (text & audio)

Example:

```tsx
import { useState } from "react";
import { Agent } from "live-agent";

export function StyledLiveChatExample() {
  const [isExpanded, setExpanded] = useState(false);

  if (!isExpanded) {
    return (
      <button
        onClick={() => setExpanded(prev => !prev)}
        className="bg-gray-400 fixed bottom-4 right-4 z-50 rounded-full w-16 h-16 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
      >
        <span className="text-white font-bold text-sm">Voomi</span>
      </button>
    );
  }

  return (
    <div className="w-[26rem] h-[780px] fixed bottom-4 right-4 z-50 transition-all duration-200">
      {/* Close Button */}
      <div className="absolute -top-2 -right-2 z-10">
        <button
          type="button"
          onClick={() => setExpanded(prev => !prev)}
          className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-100 shadow-sm"
        >
          ✕
        </button>
      </div>

      {/* Agent Component */}
      <Agent
        className="bg-white rounded-xl size-full shadow-lg border border-gray-200 flex flex-col overflow-hidden"
        defaultMode="audio"
      >
        {({
          isConnected,
          mode,
          micState,
          handleToggleMode,
          handleToggleMic,
        }) => (
          {/* ... full UI logic from your example ... */}
        ))}
      </Agent>
    </div>
  );
}
```

---

### 2. Wrap in `Agent.Provider` (`src/App.tsx`)

The `Agent.Provider` supplies configuration for the WebSocket connection and action callbacks.

```tsx
import { StyledLiveChatExample } from './Agent';
import { Agent } from 'live-agent';

function App() {
  return (
    <Agent.Provider
      config={{
        autoReconnect: false,
        reconnectDelay: 1000,
        wsUrl: "ws://localhost:8000/ws",
        actionCallbacks: {
          "navigate-url": (data) => console.log(data)
        }
      }}
    >
      <StyledLiveChatExample />
    </Agent.Provider>
  );
}

export default App;
```

---

## ⚙️ Configuration Options

The `Agent.Provider` accepts a `config` object with:

| Option            | Type       | Description |
|-------------------|------------|-------------|
| `autoReconnect`   | `boolean`  | Whether to automatically reconnect on disconnect. |
| `reconnectDelay`  | `number`   | Delay in ms before attempting reconnection. |
| `wsUrl`           | `string`   | WebSocket server URL. |
| `actionCallbacks` | `object`   | Map of action names to callback functions. |

Example:

```ts
{
  autoReconnect: true,
  reconnectDelay: 2000,
  wsUrl: "wss://your-server.com/ws",
  actionCallbacks: {
    "navigate-url": (data) => window.location.href = data.url
  }
}
```

---

## 🎯 Features in This Example

- **Floating Chat Button** — toggles the chat window.
- **Character Selection** — choose persona before connecting.
- **Connection Status** — shows "Connected" or "Disconnected".
- **Text & Audio Modes** — switch between typing and speaking.
- **Microphone Controls** — start/stop mic, show speaking/listening states.
- **Message Bubbles** — styled for user and agent messages.

---

## 🖥️ Running the Example

1. Start your WebSocket server (must match `wsUrl` in config).
2. Run the React app:

```bash
npm start
# or
yarn start
```

3. Click the floating **Voomi** button to open the chat.
