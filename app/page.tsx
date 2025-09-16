'use client'
import '../src/app/globals.css'
import Link from 'next/link';
import { Router } from '../models'
import { useEffect, useState } from 'react';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showLinks, setShowLinks] = useState(false);
  const text = " SHANNA".split('');
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, 200); // Velocidad de aparición (200ms por letra)
      return () => clearTimeout(timeout);
    } else {
      setShowLinks(true);
    }
  }, [currentIndex]);
  return (
    <div className='container'>
      <div className='contenedor'>
        <br/>
        <p className='greetings'>
            {text.slice(0, currentIndex).map((letter, index) => (
              <span key={index}>{letter}</span>
            ))}
        </p>
        <br/>

{showLinks && (
  <div className='button'>
    {Router.map((Route, index) => (
      <button key={index} onClick={() => localStorage.setItem('playVideo', 'true')}>
        <Link href={Route.href} className='Link'>
          {Route.name}
        </Link>
      </button>
    ))}
  </div>
)}

      </div>
    </div>
  );
}
export default App;
