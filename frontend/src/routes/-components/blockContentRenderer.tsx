"use client";

import { useState } from "react";
import type { 
  BlocksContent, 
  BlocksContentNode, 
  BlocksContentChild 
} from "../../types/strapiResponse";

export function BlocksRenderer({ content }: { content: BlocksContent }) {
  if (!content) return null;

  return (
    <>
      {content.map((node, index) => (
        <BlockNode key={index} node={node} />
      ))}
    </>
  );
}

function BlockNode({ node }: { node: BlocksContentNode | BlocksContentChild }) {
  // 1. Handle text leaf nodes
  if (node.type === "text") {
    const textNode = node as BlocksContentChild;
    let element = <>{textNode.text}</>;
    if (textNode.bold) element = <strong>{element}</strong>;
    if (textNode.italic) element = <em>{element}</em>;
    if (textNode.code) element = <code className="bg-muted px-1 rounded font-mono text-sm">{element}</code>;
    return element;
  }

  // 2. Handle element nodes
  const elementNode = node as BlocksContentNode;

  // Special handler for Code Blocks
  if (elementNode.type === "code") {
    // We map through children and extract text. 
    // If your Strapi structure includes line breaks as nodes, 
    // this will preserve them if they exist in the 'text' property.
    const codeContent = elementNode.children
      ?.map((c) => (c as BlocksContentChild).text || "\n")
      .join("");
      
    const language = (elementNode as any).language || "code"; 
    return <CodeBlock language={language} code={codeContent || ""} />;
  }

  const children = elementNode.children?.map((child, i) => (
    <BlockNode key={i} node={child} />
  ));

  switch (elementNode.type) {
    case "heading": {
      const level = elementNode.level || 1;
      const HeadingTag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      return <HeadingTag className="font-serif text-2xl mt-6 mb-4">{children}</HeadingTag>;
    }
    case "paragraph":
      return <p className="mb-4 leading-relaxed">{children}</p>;
    case "list": {
      const ListTag = elementNode.format === "ordered" ? "ol" : "ul";
      const listStyle = elementNode.format === "ordered" ? "list-decimal" : "list-disc";
      return <ListTag className={`list-inside ${listStyle} mb-4 space-y-1`}>{children}</ListTag>;
    }
    case "list-item":
      return <li className="ml-4">{children}</li>;
    case "quote":
      return <blockquote className="border-l-4 border-primary pl-4 italic my-6">{children}</blockquote>;
    default:
      return <div>{children}</div>;
  }
}
function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 w-full max-w-full overflow-hidden rounded-lg border border-border bg-black text-white shadow-sm">
      {/* Header bar - flex-wrap ensures content doesn't break on tiny screens */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-900 px-3 py-2 sm:px-4">
        <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
          {language}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded p-1 text-gray-400 transition-colors hover:bg-zinc-800 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          )}
          <span className="hidden text-[10px] font-semibold uppercase sm:inline-block">
            {copied ? "Copied!" : "Copy"}
          </span>
        </button>
      </div>
      
      {/* Scrollable area - touch-sensitive for mobile devices */}
      <pre className="p-3 text-xs sm:p-4 sm:text-sm overflow-x-auto touch-pan-x">
        <code>{code}</code>
      </pre>
    </div>
  );
}