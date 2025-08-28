import { useEffect, useState } from "react";
import { useLiveChatContext } from "../context";
import type { ConnectOptions, Persona } from "../types";

export interface ChatConnectRenderProps {
	onConnect: (options?: ConnectOptions) => void;
	personas: Persona[];
	isLoading: boolean;
	isError: false | string;
}

export interface ChatConnectProps {
	children?: (props: ChatConnectRenderProps) => React.ReactNode;
	className?: string;
}

export function ChatConnect({ children, className }: ChatConnectProps) {
	const { connect, projectId, baseUrl } = useLiveChatContext();

	const [personas, setPersonas] = useState<Persona[]>([]);
	const [isLoading, setIsLoading] = useState(false);
	const [isError, setIsError] = useState<false | string>(false);

  console.log(personas)

	useEffect(() => {
		if (!baseUrl) {
			setPersonas([]);
			setIsError(false);
			setIsLoading(false);
			return;
		}

		const controller = new AbortController();

		const load = async () => {
			setIsLoading(true);
			setIsError(false);

			const endpoint = new URL(`personas/${projectId}`, baseUrl);
			const res = await fetch(endpoint.toString(), {
				method: "GET",
				headers: { Accept: "application/json" },
				signal: controller.signal,
			});

			if (!res.ok) {
				setIsLoading(false);
				setIsError("Unable to fetch personas");
				return;
			}

			const data = await res.json();
			if (!Array.isArray(data)) {
				setIsError("Invalid personas payload (expected an array).");
				return;
			}

			setPersonas(data);
			setIsError(false);
			setIsLoading(false);
		};

		load();

		return () => controller.abort();
	}, [baseUrl, projectId]);

	const props: ChatConnectRenderProps = {
		onConnect: connect,
		personas,
		isLoading,
		isError,
	};

	return (
		<div className={className}>
			{children ? children(props) : <DefaultConnect {...props} />}
		</div>
	);
}

function DefaultConnect({ onConnect }: ChatConnectRenderProps) {
	return (
		<div style={{ padding: "16px", textAlign: "center" }}>
			<button type="button" onClick={() => onConnect({ persona: "DEFAULT" })}>
				Connect
			</button>
		</div>
	);
}
