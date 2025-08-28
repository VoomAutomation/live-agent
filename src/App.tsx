import { Agent } from "../lib";
import { StyledLiveChatExample } from "./Agent";

function App() {
	return (
		<Agent.Provider
			config={{
				baseUrl: "http://localhost:8000",
				projectId: "flamant",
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
