import { Agent } from "@live-agent";
import { AvatarExample } from "./components/AvatarExample";
import { useEffect } from "react";
// import { AgentExample } from "@/components/AgentExample"


function App() {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-r from-green-400 to-red-100">
      <Agent.Provider
        config={{
          baseUrl: "http://localhost:8000",
          projectId: "flamant",
          actionCallbacks: {
            "navigate-url": {
              action: (data) => console.log("navigate-url", data),
              description: "Used in navigation between website locations",
            },
            "goto-tour-location": {
              action: (data) => console.log("goto-tour-location", data),
              description: ""
            },
            "activate-landmark": {
              action: (data) => console.log("activate-landmark", data),
              description: ""
            }
          },
        }}
      >
        <div className="absolute w-96 h-[600px] overflow-hidden rounded-md bottom-4 right-4">
          <AvatarExample />
        </div>
      </Agent.Provider>
    </div>
  );
}

export default App;
