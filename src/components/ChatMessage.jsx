"use client";

import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function ChatMessage({ role, text }) {
  const isUser = role === "user";

  const copy = () => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div
      className={`mb-4 flex w-full sm:mb-6 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`
          min-w-0
          max-w-[92%]
          overflow-hidden
          rounded-xl
          px-3 py-3
          text-sm
          leading-6
          sm:max-w-[85%]
          sm:px-4 sm:py-4
          md:max-w-3xl
          md:px-5 md:py-4
          ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-[#262626] text-gray-100"
          }
        `}
      >
        {/* Message */}
        <div className="min-w-0 break-words overflow-hidden">
          <ReactMarkdown
            components={{
              p({ children }) {
                return (
                  <p className="mb-3 last:mb-0 break-words">
                    {children}
                  </p>
                );
              },

              ul({ children }) {
                return (
                  <ul className="mb-3 list-disc space-y-1 pl-5">
                    {children}
                  </ul>
                );
              },

              ol({ children }) {
                return (
                  <ol className="mb-3 list-decimal space-y-1 pl-5">
                    {children}
                  </ol>
                );
              },

              li({ children }) {
                return (
                  <li className="break-words">
                    {children}
                  </li>
                );
              },

              a({ href, children }) {
                return (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all underline underline-offset-2"
                  >
                    {children}
                  </a>
                );
              },

              code({ inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || "");

                if (!inline && match) {
                  return (
                    <div className="my-3 max-w-full overflow-x-auto rounded-lg">
                      <SyntaxHighlighter
                        style={oneDark}
                        language={match[1]}
                        PreTag="div"
                        customStyle={{
                          margin: 0,
                          minWidth: "max-content",
                          borderRadius: "8px",
                          fontSize: "13px",
                        }}
                        {...props}
                      >
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
                    </div>
                  );
                }

                return (
                  <code
                    className="break-all rounded bg-gray-800 px-1.5 py-0.5 text-xs text-gray-200"
                    {...props}
                  >
                    {children}
                  </code>
                );
              },

              pre({ children }) {
                return (
                  <div className="max-w-full overflow-x-auto">
                    {children}
                  </div>
                );
              },

              h1({ children }) {
                return (
                  <h1 className="mb-3 text-lg font-bold sm:text-xl">
                    {children}
                  </h1>
                );
              },

              h2({ children }) {
                return (
                  <h2 className="mb-3 text-base font-bold sm:text-lg">
                    {children}
                  </h2>
                );
              },

              h3({ children }) {
                return (
                  <h3 className="mb-2 text-sm font-bold sm:text-base">
                    {children}
                  </h3>
                );
              },

              blockquote({ children }) {
                return (
                  <blockquote className="my-3 border-l-4 border-gray-600 pl-3 text-gray-300">
                    {children}
                  </blockquote>
                );
              },
            }}
          >
            {text}
          </ReactMarkdown>
        </div>

        {/* Copy button */}
        {!isUser && (
          <div className="mt-3 flex justify-end border-t border-gray-700 pt-2">
            <button
              onClick={copy}
              className="rounded-md px-2 py-1 text-xs text-gray-400 transition hover:bg-gray-700 hover:text-white"
            >
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}