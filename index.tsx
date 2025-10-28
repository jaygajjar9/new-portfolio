import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const renderApp = () => {
  const rootElement = document.getElementById('root');

  // A robust check to ensure the root element exists before trying to render the app.
  if (!rootElement) {
    // Log a more descriptive error to the console to help with debugging.
    console.error('Failed to find the root element. Please ensure an element with id="root" exists in your index.html.');
    return; // Stop the app from crashing if the element is not found.
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

// To prevent any race conditions, we ensure the DOM is fully loaded before rendering the app.
// While modern browsers and module scripts often handle this, being explicit is the safest approach.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderApp);
} else {
  // The DOM was already loaded, we can render immediately.
  renderApp();
}
