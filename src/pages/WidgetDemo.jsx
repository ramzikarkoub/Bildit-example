import React from "react";
import BilditWidget from "../lib/BilditWidget.jsx";

export default function WidgetDemo() {
  return (
    <div className="container">
      <h1>React Module (BilditWidget)</h1>
      <p>
        This is a reusable component you can hand to clients using React. They
        install/import it and pass a <code>contentId</code>.
      </p>
      <div className="card">
        <BilditWidget contentId="homepage-carousel" />
      </div>

      <h2>Usage Example</h2>
      <pre className="code">{`import BilditWidget from 'bildit-widget';

export default function Home(){
  return <BilditWidget contentId="homepage-carousel" />;
}`}</pre>
      <div>
        <BilditWidget contentId="newsletter-form" />
      </div>
    </div>
  );
}
