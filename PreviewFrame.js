import React, { useRef, useEffect } from 'react';

const PreviewFrame = ({ code }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    // Core logic: Write the combined code into the iframe document for execution.
    if (iframeRef.current) {
      const document = iframeRef.current.contentDocument;
      document.open();
      document.write(code);
      document.close();
    }
  }, [code]);

  return (
    <div style={{ flex: 1, borderTop: '1px solid #ccc' }}>
      <h3 style={{ padding: '8px', backgroundColor: '#f5f5f5', margin: 0, fontSize: '0.85rem', fontWeight: 'bold' }}>
        Live Preview
      </h3>
      <iframe
        ref={iframeRef}
        title="live-preview"
        style={{ width: '100%', height: 'calc(50vh - 40px)', border: 'none' }} 
        // Sandbox is crucial for security
        sandbox="allow-scripts allow-forms allow-same-origin" 
      />
    </div>
  );
};

export default PreviewFrame;