"use client";

import { Check, Code2, Copy } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { modules } from "@/config/modules";
import { SectionHeading } from "@/components/ui/section-heading";

const setup = 'import { Railroot } from "@railroot/sdk";\n\nconst railroot = new Railroot({\n  apiKey: process.env.RAILROOT_API_KEY\n});\n\n';

function highlight(line: string) {
  const tokens = line.split(/("[^"]*"|\b(?:import|from|const|new|await)\b|\bRailroot\b|\b[A-Za-z_]+(?=:))/g);
  return tokens.map((token, index) => {
    if (index % 2 === 0) return token;
    const tone = token.startsWith('"') ? "string" : /^(import|from|const|new|await)$/.test(token) ? "keyword" : "property";
    return <span className={`token-${tone}`} key={index}>{token}</span>;
  });
}

export function Developer() {
  const [selected, setSelected] = useState(1);
  const [feedback, setFeedback] = useState("");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const code = setup + modules[selected].code;

  function selectTab(index: number) {
    setSelected(index);
    setFeedback("");
  }

  function moveTab(event: KeyboardEvent<HTMLButtonElement>) {
    const last = modules.length - 1;
    const target = { ArrowLeft: (selected + last) % modules.length, ArrowRight: (selected + 1) % modules.length, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectTab(target);
    tabRefs.current[target]?.focus();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("Copied");
    } catch {
      setFeedback("Clipboard unavailable. Select the code to copy it.");
    }
  }

  return (
    <section id="developers" className="section developer-section" aria-labelledby="developer-title">
      <div className="shell developer-grid">
        <SectionHeading id="developer-title" label="DEVELOPER EXPERIENCE" title="Built for developers. From the first line of code." description="Railroot is designing typed SDKs, a CLI and consistent APIs so teams can use the same workflows in local development and across environments." />
        <div className="editor">
          <div className="editor-head"><span><Code2 size={17} /> example.ts</span><span className="preview-badge">Proposed TypeScript SDK</span></div>
          <div className="editor-tabs" role="tablist" aria-label="SDK examples">
            {modules.map(({ title, id }, index) => (
              <button type="button" role="tab" key={id} id={`sdk-tab-${id}`} aria-controls="sdk-code" aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} ref={(node) => { tabRefs.current[index] = node; }} onKeyDown={moveTab} onClick={() => selectTab(index)}>{title}</button>
            ))}
          </div>
          <div className="editor-body" id="sdk-code" role="tabpanel" aria-labelledby={`sdk-tab-${modules[selected].id}`}>
            <button type="button" className="copy-button" onClick={copy} aria-label="Copy SDK example">{feedback === "Copied" ? <Check size={15} /> : <Copy size={15} />} {feedback === "Copied" ? "Copied" : "Copy"}</button>
            <p className="sr-only" role="status">{feedback}</p>
            {feedback && feedback !== "Copied" && <p className="copy-message" aria-hidden="true">{feedback}</p>}
            <pre tabIndex={0}><code>{code.split("\n").map((line, index) => <span className="code-line" key={index}><span className="line-number" aria-hidden="true">{index + 1}</span>{highlight(line)}{"\n"}</span>)}</code></pre>
          </div>
        </div>
      </div>
    </section>
  );
}
