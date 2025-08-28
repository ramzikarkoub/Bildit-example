import React, { useState } from 'react'

export default function NewsletterForm(){
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState(null)
  async function onSubmit(e){
    e.preventDefault()
    await new Promise(r=>setTimeout(r,500)) // simulate API
    setStatus('Subscribed successfully! (mock)')
    setEmail('')
  }
  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <input type="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <button className="cta" type="submit">Subscribe</button>
      {status && <div style={{color:'#22d3ee'}}>{status}</div>}
    </form>
  )
}
