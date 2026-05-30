/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content) return null;

  // Split content by code blocks to isolate styles
  const parts = content.split(/(```css|```html|```)/g);
  
  let isInsideCodeBlock = false;
  let codeLanguage = '';

  return (
    <div className="space-y-4 text-slate-705 leading-relaxed text-sm md:text-base">
      {parts.map((part, index) => {
        if (part === '```css') {
          isInsideCodeBlock = true;
          codeLanguage = 'css';
          return null;
        }
        if (part === '```html') {
          isInsideCodeBlock = true;
          codeLanguage = 'html';
          return null;
        }
        if (part === '```') {
          isInsideCodeBlock = false;
          codeLanguage = '';
          return null;
        }

        if (isInsideCodeBlock) {
          return (
            <div key={index} className="my-4 overflow-hidden rounded-lg border border-slate-700 bg-slate-900/90 font-mono text-xs md:text-sm">
              <div className="flex items-center justify-between border-b border-slate-700 bg-slate-950 px-4 py-2">
                <span className="text-slate-400 capitalize text-xs tracking-wider">{codeLanguage || 'code'}</span>
                <button
                  id={`copy-btn-${index}`}
                  onClick={() => {
                    navigator.clipboard.writeText(part.trim());
                    const btn = document.getElementById(`copy-btn-${index}`);
                    if (btn) {
                      btn.innerText = 'Copié !';
                      setTimeout(() => {
                        if (btn) btn.innerText = 'Copier';
                      }, 2000);
                    }
                  }}
                  className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300 hover:bg-slate-700 transition"
                >
                  Copier
                </button>
              </div>
              <pre className="p-4 overflow-x-auto text-emerald-400">
                <code>{part.trim()}</code>
              </pre>
            </div>
          );
        }

        // Render standard text, handling headings, bold, inline code and lists
        const lines = part.split('\n');
        return (
          <div key={index} className="space-y-3">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();

              // Heading 3
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={lineIdx} className="text-lg md:text-xl font-bold font-sans text-slate-900 pt-4 pb-1 border-b border-slate-200 tracking-tight">
                    {parseInlineStyles(trimmed.slice(4))}
                  </h3>
                );
              }

              // Heading 4
              if (trimmed.startsWith('#### ')) {
                return (
                  <h4 key={lineIdx} className="text-base md:text-lg font-bold font-sans text-slate-800 pt-2">
                    {parseInlineStyles(trimmed.slice(5))}
                  </h4>
                );
              }

              // Bullet points
              if (trimmed.startsWith('- ')) {
                return (
                  <ul key={lineIdx} className="list-disc pl-6 space-y-1 my-1">
                    <li className="text-slate-650">
                      {parseInlineStyles(trimmed.slice(2))}
                    </li>
                  </ul>
                );
              }

              // Horizontal line
              if (trimmed === '---') {
                return <hr key={lineIdx} className="border-slate-200 my-4" />;
              }

              // Paragraph
              if (trimmed) {
                return (
                  <p key={lineIdx} className="text-slate-650">
                    {parseInlineStyles(line)}
                  </p>
                );
              }

              return <div key={lineIdx} className="h-1" />;
            })}
          </div>
        );
      })}
    </div>
  );
}

// Helper to support inline bold (`**`) and inline code (`\``)
function parseInlineStyles(text: string): React.ReactNode[] {
  // Regex pattern to extract bold and inline code segments
  const regex = /(\*\*.*?\*\*|`.*?`)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={index} className="mx-1 px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-blue-600 font-mono text-xs md:text-sm">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
