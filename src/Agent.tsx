import { useState } from "react";
import { Agent } from "../lib";

export function StyledLiveChatExample() {
	const [isExpanded, setExpanded] = useState(false);

	if (!isExpanded) {
		return (
			<button
				type="button"
				onClick={() => setExpanded((prev) => !prev)}
				aria-label="Open Voom chat"
				className="fixed bottom-4 right-4 z-50 h-16 w-16 rounded-full bg-indigo-600 text-white shadow-2xl ring-2 ring-white/60 transition-transform duration-200 hover:scale-105 hover:shadow-[0_10px_30px_-5px_rgba(79,70,229,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/40"
			>
				<span className="text-sm font-bold">Voomi</span>
			</button>
		);
	}

	return (
		<div className="fixed bottom-4 right-4 z-50 h-[700px] w-96">
			<div className="relative h-full w-full">
				{/* Close button */}
				<div className="absolute -top-2 -right-2 z-10">
					<button
						type="button"
						onClick={() => setExpanded((prev) => !prev)}
						aria-label="Close chat"
						className="h-7 w-7 rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:bg-gray-50 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50"
					>
						<svg
							className="mx-auto h-3.5 w-3.5"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							aria-hidden="true"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>

				<Agent className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
					{({
						isConnected,
						mode,
						micState,
						handleToggleMode,
						handleToggleMic,
					}) => (
						<>
							{/* Header */}
							<Agent.Header className="flex-shrink-0 border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur">
								{({ isConnected, isMuted, onToggleMute, onDisconnect }) => (
									<div className="flex w-full items-center justify-between">
										<div className="flex items-center gap-3">
											<div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow">
												<span className="text-base font-bold">VM</span>
											</div>
											<div>
												<h3 className="text-sm font-semibold text-gray-900">
													Voomi Agent
												</h3>
												<div className="mt-0.5 flex items-center gap-2">
													<span
														className={`h-2 w-2 rounded-full ${
															isConnected ? "bg-green-500" : "bg-red-500"
														}`}
													/>
													<span className="text-xs text-gray-500">
														{isConnected ? "Connected" : "Disconnected"}
													</span>
												</div>
											</div>
										</div>

										{isConnected && (
											<div className="flex items-center gap-2">
												<button
													type="button"
													onClick={onToggleMute}
													title={isMuted ? "Unmute" : "Mute"}
													aria-pressed={isMuted}
													className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 ${
														isMuted ? "text-red-600" : ""
													}`}
												>
													{isMuted ? "🔇" : "🔊"}
												</button>
												<button
													type="button"
													onClick={onDisconnect}
													title="Disconnect"
													className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-transparent text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
												>
													✕
												</button>
											</div>
										)}
									</div>
								)}
							</Agent.Header>

							{/* Body */}
							<div className="flex min-h-0 flex-1 flex-col">
								{!isConnected ? (
									<Agent.Connect className="flex h-full flex-col items-center justify-between px-6 py-8">
										{({ onConnect, personas, isLoading, isError }) => {
											const [selectedCharacter, setSelectedCharacter] =
												useState<any>(null);

											if (isLoading) {
												return (
													<div className="flex flex-1 items-center justify-center text-sm text-gray-500">
														Loading…
													</div>
												);
											}

											if (isError) {
												return (
													<div className="flex flex-1 items-center justify-center text-sm text-red-600">
														{String(isError)}
													</div>
												);
											}

											return (
												<>
													<div className="text-center">
														<h3 className="mb-2 text-xl font-semibold text-gray-900">
															Connect to Voomi
														</h3>
														<p className="mb-6 text-sm text-gray-500">
															Choose your character to start the conversation
														</p>
													</div>

													{/* Character Selection */}
													<div className="mb-6 w-full">
														<div className="grid grid-cols-2 gap-4">
															{personas.map((persona: any) => {
																const selected =
																	selectedCharacter?.name === persona.name;
																return (
																	<button
																		key={persona.name}
																		type="button"
																		onClick={() =>
																			setSelectedCharacter(persona)
																		}
																		className={`group flex w-full cursor-pointer flex-col items-center rounded-xl border p-3 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 ${
																			selected
																				? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-500"
																				: "border-gray-200 bg-white hover:shadow-md"
																		}`}
																	>
																		<div className="relative mb-3">
																			<img
																				className="h-16 w-16 rounded-full object-fill shadow-sm"
																				src={persona.image}
																				alt={persona.name}
																			/>
																		</div>
																		<h4 className="text-sm font-semibold text-gray-900">
																			{persona.name}
																		</h4>
																		<span className="mt-1 text-xs font-medium text-indigo-600">
																			{persona.gender} • {persona.dialect}
																		</span>
																		<p className="mt-2 line-clamp-3 text-xs text-gray-500">
																			{persona.description}
																		</p>
																	</button>
																);
															})}
														</div>
													</div>

													{/* Connect Button */}
													<button
														type="button"
														disabled={!selectedCharacter}
														onClick={() =>
															onConnect({
																persona: selectedCharacter.name,
															})
														}
														className={`w-full rounded-lg px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/40 ${
															selectedCharacter
																? "bg-indigo-600 text-white hover:bg-indigo-700"
																: "cursor-not-allowed bg-gray-200 text-gray-500"
														}`}
													>
														{selectedCharacter
															? `Connect with ${selectedCharacter.name}`
															: "Select a character to connect"}
													</button>
												</>
											);
										}}
									</Agent.Connect>
								) : (
									<>
										<Agent.Messages className="min-h-0 flex-1 overflow-y-auto">
											{({ messages }) => (
												<div className="space-y-4 p-4">
													{messages.map((m: any) => {
														const isUser = m.role === "user";
														return (
															<div
																key={m.id}
																className={`flex items-end gap-2 ${
																	isUser ? "justify-end" : "justify-start"
																}`}
															>
																{!isUser && (
																	<div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
																		<span className="text-[10px] font-semibold">
																			VM
																		</span>
																	</div>
																)}
																<div
																	className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
																		isUser
																			? "rounded-br-md bg-indigo-600 text-white"
																			: "rounded-bl-md bg-gray-100 text-gray-800"
																	}`}
																>
																	{m.content}
																</div>
																{isUser && (
																	<div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
																		<span className="text-[10px] font-semibold">
																			U
																		</span>
																	</div>
																)}
															</div>
														);
													})}
												</div>
											)}
										</Agent.Messages>

										<Agent.Input
											mode={mode}
											onToggleMode={handleToggleMode}
											micState={micState}
											onToggleMic={handleToggleMic}
											className="flex-shrink-0 border-t border-gray-200 bg-white px-4 py-3"
										>
											{({
												input,
												setInput,
												onSend,
												isConnected,
												mode,
												micState,
												canToggleMic,
												onToggleMic,
												onToggleMode,
											}) => (
												<div className="space-y-3">
													{/* Controls row */}
													<div className="flex items-center justify-between">
														<button
															type="button"
															onClick={onToggleMode}
															className={`inline-flex items-center rounded-md border px-3 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 ${
																mode === "audio"
																	? "border-indigo-600 bg-indigo-50 text-indigo-700"
																	: "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
															}`}
															title="Toggle Text/Audio Mode"
															aria-pressed={mode === "audio"}
														>
															{mode === "audio" ? "Audio Mode" : "Text Mode"}
														</button>

														{isConnected && mode === "audio" && (
															<div className="flex items-center gap-2">
																<span
																	className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${
																		micState === "speaking"
																			? "bg-yellow-100 text-yellow-800"
																			: micState === "idle"
																				? "bg-green-100 text-green-700"
																				: micState === "listening"
																					? "bg-sky-100 text-sky-700"
																					: "bg-gray-100 text-gray-700"
																	}`}
																	title={`Mic: ${
																		micState === "speaking"
																			? "Speaking"
																			: micState === "idle"
																				? "Idle"
																				: micState === "listening"
																					? "Listening"
																					: "Off"
																	}`}
																>
																	{micState === "speaking"
																		? "Speaking"
																		: micState === "idle"
																			? "Idle"
																			: micState === "listening"
																				? "Listening"
																				: "Mic Off"}
																</span>

																<button
																	type="button"
																	onClick={onToggleMic}
																	disabled={!canToggleMic}
																	className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${
																		micState === "off"
																			? "border-red-600 bg-red-50 text-red-700"
																			: "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
																	} disabled:opacity-50`}
																	title={
																		micState === "off"
																			? "Start Microphone"
																			: "Stop Microphone"
																	}
																>
																	{micState === "off"
																		? "Start Mic"
																		: "Stop Mic"}
																</button>
															</div>
														)}
													</div>

													{/* Input row */}
													{mode === "text" ? (
														<form
															onSubmit={onSend}
															className="flex items-center gap-2"
														>
															<input
																type="text"
																value={input}
																onChange={(e) => setInput(e.target.value)}
																placeholder={
																	isConnected
																		? "Type a message..."
																		: "Connect to start"
																}
																disabled={!isConnected}
																className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:bg-gray-100"
															/>
															<button
																type="submit"
																disabled={!input.trim() || !isConnected}
																className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
																aria-label="Send message"
															>
																Send
															</button>
														</form>
													) : (
														<button
															type="button"
															onClick={onToggleMic}
															disabled={!canToggleMic}
															className={`w-full rounded-lg px-4 py-2 text-sm font-semibold text-white transition focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50 ${
																micState === "speaking"
																	? "bg-yellow-500"
																	: micState === "idle"
																		? "bg-green-600"
																		: micState === "listening"
																			? "bg-sky-600"
																			: "bg-gray-400"
															}`}
														>
															{micState === "off" && "Start Mic"}
															{micState === "idle" && "Listening..."}
															{micState === "speaking" && "Speaking..."}
															{micState === "listening" && "Listening..."}
														</button>
													)}
												</div>
											)}
										</Agent.Input>
									</>
								)}
							</div>
						</>
					)}
				</Agent>
			</div>
		</div>
	);
}
