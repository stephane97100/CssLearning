/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

interface CSSPlaygroundProps {
  initialHTML: string;
  initialCSS: string;
  instructions: string;
}

export default function CSSPlayground({ initialHTML, initialCSS, instructions }: CSSPlaygroundProps) {
  const [cssCode, setCssCode] = useState(initialCSS);
  const [htmlCode] = useState(initialHTML);

  useEffect(() => {
    setCssCode(initialCSS);
  }, [initialCSS]);

  // Combine HTML and CSS into a secure sandboxed source format
  const iframeSourceCode = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            margin: 0;
            padding: 20px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 140px;
            background-color: #f8fafc;
            color: #1e293b;
            overflow: hidden;
          }
          /* Custom User CSS Code Injection */
          ${cssCode}
        </style>
      </head>
      <body>
        ${htmlCode}
      </body>
    </html>
  `;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
      {/* Header bar */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
          <span className="text-xs font-semibold text-slate-650 font-mono pl-2">Atelier Pratique Interactif CSS</span>
        </div>
        <button 
          onClick={() => setCssCode(initialCSS)}
          className="text-xs text-blue-600 hover:text-blue-500 hover:underline transition bg-slate-100 px-2.5 py-1 rounded border border-slate-200"
        >
          Réinitialiser le code
        </button>
      </div>

      {/* Main split dashboard edit/preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        {/* CSS Code Editor */}
        <div className="p-4 flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-600 font-mono tracking-wider">ÉDITEUR CSS</span>
            <span className="text-[11px] text-slate-400 italic">Modifiez le CSS ci-dessous</span>
          </div>
          <textarea
            value={cssCode}
            onChange={(e) => setCssCode(e.target.value)}
            className="w-full h-36 p-3 bg-slate-900 text-emerald-400 font-mono text-xs md:text-sm rounded border border-slate-200 focus:outline-none focus:border-blue-500 resize-none leading-relaxed"
            spellCheck="false"
          />
          <div className="text-xs text-slate-650 bg-slate-50 border border-slate-100 p-2.5 rounded-md leading-relaxed">
            <strong className="text-slate-800">💡 Exercice : </strong> {instructions}
          </div>
        </div>

        {/* Real-time Visual Preview render field */}
        <div className="p-4 bg-slate-50 flex flex-col space-y-2">
          <span className="text-xs font-bold text-blue-600 font-mono tracking-wider">RENDU VISUEL TEMPS RÉEL</span>
          <div className="w-full h-36 rounded border border-slate-200 bg-white overflow-hidden relative">
            <iframe
              srcDoc={iframeSourceCode}
              title="CSS Sandbox Render frame"
              sandbox="allow-scripts"
              className="w-full h-full border-none pointer-events-auto"
            />
          </div>
          <span className="text-[11px] text-center text-slate-400 italic font-mono">Visualisation interactive sécurisée</span>
        </div>
      </div>
    </div>
  );
}
