import React, { useEffect, useState } from 'react'
import '../styles.css'

// Reusable React widget: give this file to clients
export default function BilditWidget({ contentId = 'homepage-carousel' }){
  const [slides, setSlides] = useState([])
  useEffect(()=>{
    fetch(`/data/${contentId}.json`).then(r=>r.json()).then(data=>setSlides(data.slides || []))
  },[contentId])

  if(!slides.length) return <p>Loading widget…</p>
  return (
    <div className="carousel">
      {slides.map(s => (
        <div className="item" key={s.id}>
          <img src={s.image} alt={s.caption}/>
          <p>{s.caption}</p>
        </div>
      ))}
    </div>
  )
}
