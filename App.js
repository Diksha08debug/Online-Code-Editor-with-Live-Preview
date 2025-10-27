import React, { useState, useMemo } from 'react';
import EditorPanel from './components/EditorPanel';
import PreviewFrame from './components/PreviewFrame';
import './App.css'; 

// Default starter code to display on load
const initialHtml = `<div id="app">Hello World!</div>`;
const initialCss = `
body { margin: 0; }
#app {
  padding: 20px;
  color: white; 
  font-family: sans-serif;
  background-color: #3b82f6; /* Blue */
  text-align: center;
  border-radius: 8px;
}
`;
const initialJs = `
// JavaScript is running!
// Try changing the content below:
document.getElementById('app').innerHTML = 'Hello from JavaScript!';
`;

function App() {
  // 1. State Management for the three editors
  const [htmlCode, setHtmlCode] = useState(initialHtml);
  const [cssCode, setCssCode] = useState(initialCss);
  const [jsCode, setJsCode] = useState(initialJs);

  // 2. Code Combination Logic (runs whenever code state changes)
  const combinedCode = useMemo(() => {
    return `
      <html>
        <head>
          <style>${cssCode}</style>
        </head>
        <body>
          ${htmlCode}
          <script>${jsCode}</script>
        </body>
      </html>
    `;
  }, [htmlCode, cssCode, jsCode]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <header style={{ padding: '16px', backgroundColor: '#3b82f6', color: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.2)', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 'bold' }}>💻 Online Code Editor</h1>
      </header>

      {/* Editor Containers (Top half: 3 horizontal panels) */}
      <div style={{ display: 'flex', flex: 1, maxHeight: '50vh', borderBottom: '1px solid #ccc' }}>
        <EditorPanel language="HTML" value={htmlCode} onChange={setHtmlCode} />
        <EditorPanel language="CSS" value={cssCode} onChange={setCssCode} />
        <EditorPanel language="JavaScript" value={jsCode} onChange={setJsCode} />
      </div>

      {/* Live Preview Container (Bottom half) */}
      <div style={{ flex: 1, minHeight: '50vh' }}>
        <PreviewFrame code={combinedCode} />
      </div>
    </div>
  );
}

export default App;