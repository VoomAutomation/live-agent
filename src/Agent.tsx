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
      <div className="absolute -top-2 -right-2 z-10">
        <button
          type="button"
          onClick={() => setExpanded(prev => !prev)}
          className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-gray-200 hover:bg-gray-100 shadow-sm"
        >
          <svg
            className="w-3 h-3 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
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
          <>
            {/* Header */}
            <Agent.Header className="px-4 py-3 flex flex-col border-b border-gray-200 bg-gray-50 flex-shrink-0">
              {({ isConnected, isMuted, onToggleMute, onDisconnect }) => (
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
                      VM
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Voomi Agent</h3>
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"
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
                        onClick={onToggleMute}
                        className={`p-2 rounded-full hover:bg-gray-200 ${isMuted ? "text-red-500" : "text-gray-600"
                          }`}
                        title={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? "🔇" : "🔊"}
                      </button>
                      <button
                        onClick={onDisconnect}
                        className="p-2 rounded-full hover:bg-gray-200 text-gray-600"
                        title="Disconnect"
                      >
                        ✕
                      </button>
                    </div>
                  )}
                </div>
              )}
            </Agent.Header>

            {/* Body */}
            <div className="flex flex-col size-full min-h-0">
              {!isConnected ? (
                <Agent.Connect className="flex-col h-full flex items-center justify-between px-6 py-8">
                  {({ onConnect }) => {
                    const [selectedCharacter, setSelectedCharacter] = useState(null);

                    const characters = [
                      {
                        id: "male_egyptian",
                        name: "Omar",
                        gender: "Male",
                        dialect: "Egyptian",
                        description: "Friendly and confident with a warm Egyptian tone.",
                        emoji: "🧔🏻",
                      },
                      {
                        id: "male_saudi",
                        name: "Fahad",
                        gender: "Male",
                        dialect: "Gulf (Saudi)",
                        description: "Polite and formal with a clear Saudi accent.",
                        emoji: "👳🏽‍♂️",
                      },
                      {
                        id: "female_levantine",
                        name: "Layla",
                        gender: "Female",
                        dialect: "Levantine",
                        description: "Calm and engaging with a soft Levantine tone.",
                        emoji: "👩🏻",
                      },
                      {
                        id: "female_maghrebi",
                        name: "Amina",
                        gender: "Female",
                        dialect: "Maghrebi",
                        description: "Energetic and expressive with a Maghrebi accent.",
                        emoji: "🧕🏽",
                      },
                    ];

                    return (
                      <>
                        <div className="text-center">
                          <h3 className="font-semibold text-2xl mb-2">Connect to Voomi</h3>
                          <p className="text-base-content/60 mb-6 text-sm">
                            Choose your character to start the conversation
                          </p>
                        </div>

                        {/* Character Selection */}
                        <div className="mb-6 w-full">
                          <div className="grid grid-cols-2 gap-6">
                            {characters.map((char) => (
                              <div
                                key={char.id}
                                onClick={() => setSelectedCharacter(char)}
                                className={`cursor-pointer rounded-xl p-6 flex flex-col items-center text-center transition transform hover:scale-105 hover:shadow-lg ${selectedCharacter?.id === char.id
                                  ? "bg-indigo-100 border-2 border-indigo-500"
                                  : "bg-white border border-gray-200"
                                  }`}
                              >
                                <div className="text-5xl mb-3">{char.emoji}</div>
                                <h4 className="font-bold text-lg">{char.name}</h4>
                                <span className="text-xs font-medium text-indigo-600 mt-1">
                                  {char.gender} • {char.dialect}
                                </span>
                                <p className="text-xs text-gray-500 mt-2">{char.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Connect Button */}
                        <button
                          type="button"
                          disabled={!selectedCharacter}
                          onClick={() =>
                            onConnect({
                              persona: selectedCharacter.gender.toLowerCase(),
                              dialect: selectedCharacter.dialect.toUpperCase(),
                            })
                          }
                          className={`px-6 py-3 rounded-lg shadow w-full text-lg font-semibold transition ${selectedCharacter
                            ? "bg-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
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
                  <Agent.Messages className="overflow-y-auto flex-1 min-h-0">
                    {({ messages }) => (
                      <div className="p-4 space-y-3">
                        {messages.map((m) => (
                          <div
                            key={m.id}
                            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"
                              }`}
                          >
                            <div
                              className={`px-4 py-2 rounded-lg max-w-[80%] break-words ${m.role === "user"
                                ? "bg-indigo-600 text-white"
                                : "bg-gray-100 text-gray-800"
                                }`}
                            >
                              {m.content}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </Agent.Messages>

                  <Agent.Input
                    mode={mode}
                    onToggleMode={handleToggleMode}
                    micState={micState}
                    onToggleMic={handleToggleMic}
                    className="border-t border-gray-200 bg-gray-50 px-4 py-3 flex-shrink-0"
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
                      <form
                        onSubmit={onSend}
                        className="flex items-center gap-2 w-full"
                      >
                        <button
                          type="button"
                          onClick={onToggleMode}
                          className="px-3 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm flex-shrink-0"
                        >
                          {mode === "audio" ? "🎤" : "💬"}
                        </button>

                        {mode === "text" ? (
                          <>
                            <input
                              type="text"
                              value={input}
                              onChange={(e) => setInput(e.target.value)}
                              placeholder="Type a message..."
                              disabled={!isConnected}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 min-w-0"
                            />
                            <button
                              type="submit"
                              disabled={!input.trim() || !isConnected}
                              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex-shrink-0"
                            >
                              Send
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={onToggleMic}
                            disabled={!canToggleMic}
                            className={`flex-1 px-4 py-2 rounded-lg text-white ${micState === "speaking"
                              ? "bg-yellow-500"
                              : micState === "idle"
                                ? "bg-green-500"
                                : "bg-gray-400"
                              }`}
                          >
                            {micState === "off" && "Start Mic"}
                            {micState === "idle" && "Listening..."}
                            {micState === "speaking" && "Speaking..."}
                          </button>
                        )}
                      </form>
                    )}
                  </Agent.Input>
                </>
              )}
            </div>
          </>
        )}
      </Agent>
    </div>
  );
}
