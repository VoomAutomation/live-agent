import { Agent } from "@live-agent";
import { AvatarExample } from "./components/AvatarExample";
// import { AgentExample } from "@/components/AgentExample"

function App() {
  return (
    <Agent.Provider
      config={{
        baseUrl: "http://localhost:8000",
        projectId: "flamant",
        actionCallbacks: {
          "navigate-url": (data) => console.log("navigate-url", data),
          "goto-tour-location": (data) => console.log("goto-tour-location", data),
          "activate-landmark": (data) => console.log("activate-landmark", data),
        },
      }}
    >
      <div className="h-screen w-screen">
        <AvatarExample />
      </div>
    </Agent.Provider>
  );
}

export default App;
