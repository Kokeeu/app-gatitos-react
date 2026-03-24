import { useEffect, useState } from 'react'
import './app.css'
export default function App() { 
  const [fact, setFact] = useState()
  const [imageUrl, setImageUrl] = useState()

  useEffect(() => {
    fetch('https://catfact.ninja/fact')
      .then(res => res.json())
      .then(data => setFact(data.fact))
      
  }, [])

  useEffect(() => {
    if (!fact) return
    const firstWord = fact.split(' ', 3).join(' ')
    

    fetch(`https://cataas.com/cat/says/${firstWord}?json=true`) 
      .then(res => res.json())
      .then(data => setImageUrl(data.url))
  }, [fact])

  return (
    <main>
      <h1>datos curiosos sobre los gatos</h1>

      {fact && <p>{fact}</p>}

{imageUrl && (
  <img 
    src={imageUrl.startsWith('http') ? imageUrl : `https://cataas.com${imageUrl}`} 
    alt="Gatito interactivo" 
  />
)}

    </main>
  )
}
