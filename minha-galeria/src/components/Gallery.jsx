// src/components/Gallery.jsx
import Profile from './Profile';

export default function Gallery() {
  return (
    <section style={{ textAlign: 'center', padding: '40px', fontFamily: 'sans-serif' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>Minha Galeria de Perfis</h2>
      
      {/* Container flexível para alinhar os perfis lado a lado */}
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Profile />
        <Profile />
        <Profile />
        <Profile />
      </div>
    </section>
  );
}