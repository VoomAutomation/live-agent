import { Agent } from "@live-agent";
import { AvatarExample } from "./components/AvatarExample";
// import { useEffect } from "react";
// import { AvatarChat } from "./components/Example";
// import { AgentExample } from "@/components/AgentExample"


function App() {
  return (
    <div className="min-h-screen w-screen bg-gradient-to-r from-green-400 to-red-100">
      <Agent.Provider
        config={{
          baseUrl: "http://localhost:8000",
          projectId: "flamant",
          tablesId: {
            "units": "68f076d57a0cc804cb640dad",
            "personas": "6909d7790a81e6f73a89770e",
            "features": "6909fc710a81e6f73a899107",
            "additional_info": "6909fd2a0a81e6f73a899430",
            "landmarks": "6909fe7f166045411273757b",
            "masterplans": "690a00741660454112737fff",
            "buildings": "690a01d81660454112738404",
            "floors": "690a02bb166045411273850f",
            "units_informations": "690a1f641660454112739731",
            "units_tours": "690a2027166045411273979d",
            "masterplans_views": "690a21341660454112739a60",
            "masterplans_tours": "690a21401660454112739ac2",
            "buildings_views": "690a217f1660454112739b7d",
          },
          actionCallbacks: {
            "navigate-url": {
              action: (data) => console.log("navigate-url", data),
              data_type: "URL",
              description: "Used in navigation between website locations",
            },
            "goto-tour-location": {
              action: (data) => console.log("goto-tour-location", data),
              data_type: "tour-location",
              description: "Used only in tours to navigate between tour locations",
            },
            "activate-landmark": {
              action: (data) => console.log("activate-landmark", data),
              data_type: "landmark",
              description: "Used only in the '/' to activate a landmark",
            }
          },
        }}
      >
        <div className="absolute w-96 h-[600px] overflow-hidden rounded-md bottom-4 right-4">
          {/* <AvatarChat /> */}
          <AvatarExample />
        </div>
      </Agent.Provider>
    </div>
  );
}

export default App;
