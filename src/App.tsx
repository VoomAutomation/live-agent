import { Agent } from "../lib";
import { StyledLiveChatExample } from "./Agent";

function App() {
	return (
		<Agent.Provider
			config={{
				autoReconnect: false,
				reconnectDelay: 1000,
				wsUrl: "ws://localhost:8000/flamant",
				actionCallbacks: {
					"navigate-url": (data) => console.log(data),
				},
			}}
		>
			<StyledLiveChatExample />
		</Agent.Provider>
	);
}

export default App;
