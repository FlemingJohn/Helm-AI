import type { KeyboardEvent } from "react";
import { useState } from "react";
import type { ContextOption } from "../interfaces/chat";

export const useChatComposer = (onSend: (text: string) => void) => {
  const [text, setText] = useState("");
  const isMenuOpen = text.endsWith("@");
  const hasText = text.trim().length > 0;

  const send = () => {
    if (hasText) {
      onSend(text.trim());
      setText("");
    }
  };

  const pickContext = (option: ContextOption) => {
    const textBeforeMention = text.slice(0, -1);
    setText(`${textBeforeMention}@${option.label} `);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  };

  return { text, setText, isMenuOpen, hasText, send, pickContext, handleKeyDown };
};
