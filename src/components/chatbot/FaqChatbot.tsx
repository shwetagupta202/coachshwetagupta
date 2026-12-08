import { useEffect, useRef } from "react";
import { FAQ_BOT_CSS, FAQ_BOT_MARKUP, mountFaqBot } from "./faqBot";

/**
 * Site-wide AI Agent Domination FAQ chatbot.
 * The markup is static, so server and client render the same HTML; the chat
 * behaviour is attached in the browser after hydration.
 */
export function FaqChatbot() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (rootRef.current) mountFaqBot(rootRef.current);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FAQ_BOT_CSS }} />
      <div
        id="aadbot"
        aria-live="polite"
        ref={rootRef}
        dangerouslySetInnerHTML={{ __html: FAQ_BOT_MARKUP }}
      />
    </>
  );
}
