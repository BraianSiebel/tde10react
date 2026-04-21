// src/components/Profile.jsx

export default function Profile() {
  return (
    <img
      src="https://picsum.photos/200" 
      alt="Foto de perfil aleatória"
      style={{
        width: '150px',
        height: '150px',
        borderRadius: '50%',
        objectFit: 'cover',
        margin: '15px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
      }}
    />
  );
}