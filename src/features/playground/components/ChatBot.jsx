import React, { useEffect, useRef } from 'react';

const Chatbot = ({ botId = '' }) => {
  const iframeRef = useRef(null);
  const botUrl = import.meta.env.VITE_BOT_URL

  useEffect(() => {
    const htmlContent = `
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Chatbot</title>
        </head>
        <body>
          <script>
            window.chatbotConfig = {
              bot_id: "${botId}", // Ensure botId is a string
              organization: "Complere Dev 🤖1",
              botScriptUrl:"${botUrl}",
            };
          </script>
          <script src="${botUrl}/widget-loader.js"></script>
        </body>
      </html>
    `;

    // Create a blob from the HTML content
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Set the iframe's src to the blob URL
    iframeRef.current.src = url;

    // Clean up the URL object on unmount
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [botId]); // Include botId in the dependency array to handle changes

  return (
    <div>
      <iframe
        ref={iframeRef}
        title="Chatbot Iframe"
        width="90%"
        height="550px"
        style={{
          border: "none",
          position: "fixed",
          bottom: "3px", // Include "px" for proper positioning
          left: "50%", // Center horizontally
          transform: "translateX(-50%)", // Adjust position for centering
          zIndex: 1000
        }}
      />
    </div>
  );
};

export default Chatbot;
