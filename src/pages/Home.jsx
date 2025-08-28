import React, { useEffect, useState } from "react";
import Carousel from "../components/Carousel.jsx";
import NewsletterForm from "../components/NewsletterForm.jsx";

export default function Home() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("/data/homepage-carousel.json")
      .then((r) => r.json())
      .then(setData);
  }, []);

  return (
    <div className="container">
      <section className="hero">
        <div>
          <h1>Launch campaigns without redeploys</h1>
          <p>
            Marketing content like carousels and hero banners is editable
            outside code. This demo shows API integration, an SDK snippet, and a
            reusable React module.
          </p>
          <a className="cta" href="/snippet">
            See the SDK snippet
          </a>
        </div>
        <div className="card">
          {data ? <Carousel slides={data.slides} /> : <p>Loading carousel…</p>}
        </div>
      </section>

      <section style={{ marginTop: 32 }} className="card">
        <h2 style={{ marginTop: 0 }}>Newsletter</h2>
        <p className="muted">
          Simple client‑side form that hits an API endpoint.
        </p>
        <NewsletterForm />
      </section>
    </div>
  );
}
