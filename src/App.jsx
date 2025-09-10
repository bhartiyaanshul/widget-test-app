import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  // Initialize ConvAI Widget
  // useEffect(() => {
  //   // Register the widget
  //   if (!customElements.get('convai-widget')) {
  //     registerWidget('convai-widget');
  //   }

  //   // Create and configure the widget
  //   const widget = document.createElement('convai-widget');
  //   widget.setAttribute('agent-id', 'agent_5101k244sj99fh6vx9tm7bkjgvgp');
  //   widget.setAttribute('placement', 'bottom-center');
  //   widget.setAttribute('variant', 'compact');
  //   widget.setAttribute('transcript', 'true');
  //   widget.setAttribute('text-input', 'true');


  //   // Add to body for proper positioning
  //   document.body.appendChild(widget);

  //   // Cleanup on unmount
  //   return () => {
  //     if (document.body.contains(widget)) {
  //       document.body.removeChild(widget);
  //     }
  //   };
  // }, []);



  return (
    <>

      <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h2>ConvAI Widget Test</h2>
        <p>Look for the ConvAI widget in the bottom-right corner!</p>
        <p>You should see "Powered by Pitchline Conversational AI" at the bottom of the widget.</p>
        <p><strong>Custom styling applied:</strong> Reduced border radius for a more modern look!</p>
      </div>
    </>
  )
}

export default App
