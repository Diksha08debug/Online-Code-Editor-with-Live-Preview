import React from 'react';
import Editor from '@monaco-editor/react';

const EditorPanel = ({ language, value, onChange }) => {
  return (
    <div style={{ flex: 1, borderRight: '1px solid #ccc' }}>
      <h3 style={{ padding: '8px', backgroundColor: '#f5f5f5', margin: 0, fontSize: '0.85rem', fontWeight: 'bold' }}>
        {language}
      </h3>
      <Editor
        height="30vh" 
        language={language.toLowerCase()} 
        theme="vs-dark"
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false
        }}
      />
    </div>
  );
};

export default EditorPanel;