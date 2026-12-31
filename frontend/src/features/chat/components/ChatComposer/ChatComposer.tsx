import { useRef } from "react";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { KeyHints } from "../../../../shared/components/KeyHints/KeyHints";
import { composerKeyHints } from "../../../../shared/content/composerKeyHints";
import { contextOptions } from "../../content/contextOptions";
import { useChatComposer } from "../../hooks/useChatComposer";
import type { ChatComposerProps, ContextOption } from "../../interfaces/chat";
import { ContextMenu } from "./ContextMenu";

export const ChatComposer = ({ onSend }: ChatComposerProps) => {
  const { text, setText, isMenuOpen, hasText, send, pickContext, handleKeyDown } = useChatComposer(onSend);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handlePick = (option: ContextOption) => {
    pickContext(option);
    inputRef.current?.focus();
  };

  return (
    <div className="chat-composer">
      {isMenuOpen ? <ContextMenu options={contextOptions} onPick={handlePick} /> : null}
      <div className="chat-composer-box">
        <textarea
          ref={inputRef}
          className="chat-composer-input"
          aria-label="Ask a follow-up"
          placeholder="Ask a follow-up"
          rows={2}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="chat-composer-footer">
          <KeyHints hints={composerKeyHints} />
          <button type="button" className="composer-send" aria-label="Send" disabled={!hasText} onClick={send}>
            <StudioIcon name="arrow-up" />
          </button>
        </div>
      </div>
    </div>
  );
};
