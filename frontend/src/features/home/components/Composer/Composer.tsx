import type { KeyboardEvent } from "react";
import { Dropdown } from "../../../../shared/components/Dropdown/Dropdown";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { useComposer } from "../../hooks/useComposer";
import type { ComposerProps } from "../../interfaces/home";
import "../../styles/Composer.css";

export const Composer = ({ promptText, onPromptTextChange, onSend, onAttach }: ComposerProps) => {
  const { runsLeft, agent, mode, model, effort, project } = useComposer();
  const hasPrompt = promptText.trim().length > 0;

  const sendPrompt = () => {
    if (hasPrompt) {
      onSend(agent.label);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendPrompt();
    }
  };

  return (
    <div className="composer">
      <div className="composer-box">
        <textarea
          className="composer-input"
          aria-label="Ask Helm"
          placeholder="Describe the quote, tender or drawing check. Helm plans it, runs it and asks before anything goes out."
          value={promptText}
          onChange={(event) => onPromptTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="composer-toolbar">
          <IconButton iconName="plus" label="Attach a file" variant="outlined" onClick={onAttach} />
          <Dropdown menuTitle="Choose an agent" iconName="agent" buttonLabel={agent.label} options={agent.options} selectedValue={agent.value} onSelect={agent.select} alignment="start" />
          <span className="composer-credits">
            Runs left <span className="composer-credits-value">{runsLeft}</span>
          </span>
          <div className="composer-toolbar-end">
            <Dropdown menuTitle="How Helm works" iconName="play" buttonLabel={mode.label} options={mode.options} selectedValue={mode.value} onSelect={mode.select} alignment="end" />
            <Dropdown
              menuTitle="Model"
              iconName="spark"
              buttonLabel={
                <span>
                  {model.label} <span className="composer-muted">{effort.label}</span>
                </span>
              }
              options={model.options}
              selectedValue={model.value}
              onSelect={model.select}
              alignment="end"
            />
            <button type="button" className="composer-send" aria-label="Send" disabled={!hasPrompt} onClick={sendPrompt}>
              <StudioIcon name="arrow-up" />
            </button>
          </div>
        </div>
      </div>
      <div className="composer-context">
        <Dropdown menuTitle="Project" iconName="anchor" buttonLabel={project.label} options={project.options} selectedValue={project.value} onSelect={project.select} alignment="start" />
        <Dropdown menuTitle="Effort" iconName="layers" buttonLabel={`${effort.label} effort`} options={effort.options} selectedValue={effort.value} onSelect={effort.select} alignment="start" />
      </div>
    </div>
  );
};
