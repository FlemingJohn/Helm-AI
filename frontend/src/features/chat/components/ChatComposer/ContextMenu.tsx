import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ContextMenuProps } from "../../interfaces/chat";

export const ContextMenu = ({ options, onPick }: ContextMenuProps) => (
  <div className="chat-context-menu" role="listbox" aria-label="Add context">
    <span className="chat-context-menu-title">Add context</span>
    {options.map((option) => (
      <button key={option.id} type="button" role="option" aria-selected={false} className="chat-context-option" onClick={() => onPick(option)}>
        <StudioIcon name={option.iconName} size={14} />
        <span className="chat-context-option-label">{option.label}</span>
        <span className="chat-context-option-group">{option.group}</span>
      </button>
    ))}
  </div>
);
