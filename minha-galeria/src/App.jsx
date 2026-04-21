import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Gallery from './components/Gallery';
export default function App() {
  return (
    <div style={{ backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      {/* Chamando o componente principal que contém os perfis */}
      <Gallery />
    </div>
  );
}