const { useState } = React;

const getFavoritos = () => {
  const datos = localStorage.getItem('favoritos-react');
  return datos ? JSON.parse(datos) : [];
};

const Favoritos = () => {
  const [favoritos, setFavoritos] = useState(getFavoritos);

  const eliminar = (id) => {
    const nuevos = favoritos.filter(f => f.id !== id);
    localStorage.setItem('favoritos-react', JSON.stringify(nuevos));
    setFavoritos(nuevos);
  };

  const limpiarTodos = () => {
    localStorage.setItem('favoritos-react', JSON.stringify([]));
    setFavoritos([]);
  };

  const colorEstado = (status) =>
    status === 'Alive' ? '#97ce4c' : status === 'Dead' ? '#e74c3c' : '#aaa';

  return (
    <div style={{ padding: '24px', paddingTop: '72px' }}>
      <h1 style={{ fontSize: '1.6rem', color: '#97ce4c', marginBottom: '24px' }}>⭐ Favoritos</h1>

      {favoritos.length > 0 && (
        <button
          onClick={limpiarTodos}
          style={{ display: 'block', marginBottom: '24px', padding: '10px 28px', background: 'none', border: '2px solid #e74c3c', color: '#e74c3c', borderRadius: '50px', fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer' }}
        >
          🗑 Limpiar todos
        </button>
      )}

      {favoritos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 24px', color: '#555' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '16px' }}>😕 Aún no tienes favoritos</p>
          <a href="personajes.html" style={{ color: '#97ce4c', textDecoration: 'none', fontWeight: '700', border: '2px solid #97ce4c', padding: '10px 24px', borderRadius: '50px' }}>
            Explorar personajes
          </a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {favoritos.map(personaje => (
            <div key={personaje.id} style={{ background: '#1f2833', borderRadius: '16px', overflow: 'hidden', border: '2px solid #97ce4c' }}>
              <img src={personaje.image} alt={personaje.name} loading="lazy" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '12px' }}>
                <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {personaje.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#aaa', marginBottom: '10px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: colorEstado(personaje.status), flexShrink: 0, display: 'inline-block' }} />
                  {personaje.status} · {personaje.species}
                </div>
                <button
                  onClick={() => eliminar(personaje.id)}
                  style={{ width: '100%', padding: '8px', background: 'none', border: '1px solid #e74c3c', color: '#e74c3c', borderRadius: '8px', fontSize: '0.85rem', cursor: 'pointer' }}
                  onMouseOver={e => { e.target.style.background = '#e74c3c'; e.target.style.color = 'white'; }}
                  onMouseOut={e => { e.target.style.background = 'none'; e.target.style.color = '#e74c3c'; }}
                >
                  🗑 Quitar de favoritos
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Favoritos />);
