import { Agent } from "@live-agent";
import { AgentExample } from "@/components/AgentExample"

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
      <div className="absolute bottom-4 right-4">
        <AgentExample />
      </div>
    </Agent.Provider>
  );
}

export default App;
