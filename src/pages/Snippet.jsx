import React from "react";

function CodeBlock({ code }) {
  return (
    <pre className="code">
      <code>{code}</code>
    </pre>
  );
}

export default function Snippet() {
  const contentId = "homepage-carousel";
  const snippet = `<div id="bildit-${contentId}"></div>
<script src="https://bildit-example.vercel.app/sdk.js"></script>
<script>
  BilditSDK.renderCarousel({
    container: "#bildit-${contentId}",
    contentId: "${contentId}"
  });
</script>`;

  return (
    <div className="container">
      <h1>SDK Snippet</h1>
      <p>
        Give this to clients who don’t use React. Drop it anywhere in their
        site.
      </p>
      <CodeBlock code={snippet} />

      <h2>Live Preview (served from /public/embed-snippet.html)</h2>
      <p>
        <a href="/embed-snippet.html" target="_blank" rel="noreferrer">
          Open preview in new tab →
        </a>
      </p>
    </div>
  );
}
