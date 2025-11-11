import { useState, useEffect, useMemo } from "react";
import { Agent } from "@live-agent";
import type { Persona, ChatConnectRenderProps } from "@live-agent/types";
import { LANGUAGES, type Language } from "./utils";
import { Button } from "@/components/ui/button";

export type AgentConnectBtnProps = {
  selectedPersona: Persona | null | undefined;
  setSelectedPersona: React.Dispatch<React.SetStateAction<Persona | null | undefined>>;
};

export function AgentConnectBtn({ selectedPersona, setSelectedPersona }: AgentConnectBtnProps) {
  return (
    <Agent.Connect className="relative size-full flex flex-col items-center justify-between gap-2 p-4 overflow-hidden">
      {(props) => <Connect {...props} selectedPersona={selectedPersona} setSelectedPersona={setSelectedPersona} />}
    </Agent.Connect>
  );
}

function Connect({ onConnect, selectedPersona, setSelectedPersona }: ChatConnectRenderProps & AgentConnectBtnProps) {
  return <Button
    type="button"
    onClick={() => {
      onConnect({ persona: "fahd" });
    }}
    className="w-full gap-2 lg:text-lg"
    size="lg"
    data-no-drag
  >
    Connect with fahd
  </Button>;
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);

  useEffect(() => {
    setSelectedPersona(null);
  }, [setSelectedPersona]);

  const filteredPersonas = useMemo(() => {
    if (!selectedLanguage) return [];
    return personas.filter((persona: Persona) => persona.language_code === selectedLanguage.id);
  }, [personas, selectedLanguage]);

  return (
    <div className="items-center flex flex-col gap-2 lg:gap-4 justify-between size-full py-4">
      <div className="text-center">
        <h3 className="text-base lg:text-lg font-semibold">Connect to Voom</h3>
        <p className="mb-4 text-xs lg:text-sm text-base-content/60">
          {!selectedLanguage ? "Select a language first" : "Select a persona to start the conversation"}
        </p>
      </div>

      {!selectedLanguage && (
        <div className="h-full items-center grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-4 w-full min-w-0">
          {LANGUAGES.map((language: Language) => (
            <Button
              key={language.id}
              type="button"
              variant="outline"
              onClick={() => setSelectedLanguage(language)}
              className="group w-full h-fit py-2 flex-col justify-center transition-colors duration-200"
              data-no-drag
              aria-label={`Select ${language.name}`}
            >
              <div className="flex w-full lg:flex-col items-center gap-4">
                <span className="text-2xl" aria-hidden="true">
                  {language.flag}
                </span>
                <div className="flex-1 text-center flex items-center flex-col">
                  <div className="text-sm lg:text-base font-semibold">{language.name}</div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      )}

      {selectedLanguage && (
        <>
          <div className="flex flex-col items-center gap-2 lg:gap-4 flex-1 min-h-0">
            <div className="w-full flex items-center justify-evenly">
              <div className="flex items-center gap-2">
                <span className="text-lg">{selectedLanguage.flag}</span>
                <span className="text-sm font-medium">{selectedLanguage.name}</span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedLanguage(null)}
                data-no-drag
              >
                Change Language
              </Button>
            </div>

            {isLoading && (
              <div className="w-full text-center text-sm text-base-content/60">Loading personas…</div>
            )}
            {isError && (
              <div className="w-full text-center text-sm text-error">{isError}</div>
            )}

            {!isLoading && !isError && (
              <div className="flex-1 min-h-0 w-full min-w-0">
                <div className="h-full overflow-y-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-4 min-w-0">
                    {filteredPersonas.map((p) => {
                      const isSelected = selectedPersona?.name === p.name;
                      return (
                        <Button
                          key={p.name}
                          type="button"
                          variant={isSelected ? "default" : "outline"}
                          onClick={() => setSelectedPersona(p)}
                          className="group w-full h-fit py-2 flex-col justify-center transition-colors duration-200"
                          data-no-drag
                          aria-pressed={isSelected}
                          aria-label={`Select ${p.name}`}
                        >
                          <div className="flex w-full lg:flex-col items-center gap-4">
                            <span className="text-2xl" aria-hidden="true">
                              <img src={p.image} alt="" className="size-[50px] overflow-hidden rounded-full object-fill" />
                            </span>
                            <div className="flex-1 text-center flex items-center flex-col min-w-0">
                              <div className="flex lg:flex-col gap-2 lg:gap-4 items-center w-full">
                                <div className="text-sm lg:text-base font-semibold truncate">{p.name}</div>
                                <div className="text-xs lg:text-sm opacity-70 truncate">{p.gender} • {p.dialect}</div>
                              </div>
                              {/* <div className="mt-1 group-hover:text-black/60 text-xs lg:text-sm text-base-content/60">{p.description}</div> */}
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Button
            type="button"
            disabled={!selectedPersona}
            onClick={() => {
              if (!selectedPersona) return;
              onConnect({ persona: "fahd" });
            }}
            className="w-full gap-2 lg:text-lg"
            size="lg"
            data-no-drag
          >
            {selectedPersona ? `Connect with ${selectedPersona.name}` : "Select a persona to continue"}
          </Button>
        </>
      )}
    </div>
  );
}
