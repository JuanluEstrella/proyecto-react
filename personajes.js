const { useState, useEffect, useCallback } = React;

// ── UTILIDADES FAVORITOS ──────────────────────────────────
const getFavoritos = () => {
  const datos = localStorage.getItem('favoritos-react');
  return datos ? JSON.parse(datos) : [];
};

const toggleFavorito = (personaje) => {
  const favoritos = getFavoritos();
  const existe = favoritos.some(f => f.id === personaje.id);
  const nuevos = existe
    ? favoritos.filter(f => f.id !== personaje.id)
    : [...favoritos, personaje];
  localStorage.setItem('favoritos-react', JSON.stringify(nuevos));
  return !existe;
};

// ── COMPONENTE CARD ───────────────────────────────────────
const Card = ({ personaje, onVerDetalle }) => {
  const [esFav, setEsFav] = useState(() =>
    getFavoritos().some(f => f.id === personaje.id)
  );

  const colorEstado = personaje.status === 'Alive' ? '#97ce4c'
    : personaje.status === 'Dead' ? '#e74c3c' : '#aaa';

  const handleFav = (e) => {
    e.stopPropagation();
    const nuevoEstado = toggleFavorito(personaje);
    setEsFav(nuevoEstado);
  };

  return (
    <div
      onClick={() => onVerDetalle(personaje)}
      style={{
        background: '#1f2833', borderRadius: '16px', overflow: 'hidden',
        cursor: 'pointer', border: '2px solid transparent', position: 'relative',
        transition: 'transform 0.2s, border-color 0.2s',
      }}
      onMouseOver={e => { e.currentTarget.style.borderColor = '#97ce4c'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
      onMouseOut={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <img src={personaje.image} alt={personaje.name} loading="lazy" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', display: 'block' }} />
      <div style={{ padding: '12px' }}>
        <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {personaje.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#aaa' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: colorEstado, flexShrink: 0, display: 'inline-block' }} />
          {personaje.status} · {personaje.species}
        </div>
      </div>
      <button
        onClick={handleFav}
        style={{
          position: 'absolute', top: '8px', right: '8px',
          background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%',
          width: '32px', height: '32px', fontSize: '1rem', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {esFav ? '⭐' : '🤍'}
      </button>
    </div>
  );
};

// ── COMPONENTE MODAL ──────────────────────────────────────
const Modal = ({ personaje, onCerrar }) => {
  const [esFav, setEsFav] = useState(() =>
    getFavoritos().some(f => f.id === personaje.id)
  );

  useEffect(() => {
    const cerrarConEsc = (e) => { if (e.key === 'Escape') onCerrar(); };
    document.addEventListener('keydown', cerrarConEsc);
    return () => document.removeEventListener('keydown', cerrarConEsc);
  }, [onCerrar]);

  const handleFav = () => {
    const nuevoEstado = toggleFavorito(personaje);
    setEsFav(nuevoEstado);
  };

  const filas = [
    { label: 'Estado',       valor: personaje.status },
    { label: 'Especie',      valor: personaje.species },
    { label: 'Género',       valor: personaje.gender },
    { label: 'Origen',       valor: personaje.origin.name },
    { label: 'Localización', valor: personaje.location.name },
    { label: 'Episodios',    valor: `${personaje.episode.length} episodios` },
  ];

  return (
    <div
      onClick={onCerrar}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100, padding: '24px',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#1f2833', borderRadius: '20px', maxWidth: '520px',
          width: '100%', overflow: 'hidden', border: '2px solid #97ce4c',
          maxHeight: '90vh', overflowY: 'auto', position: 'relative',
        }}
      >
        <button
          onClick={onCerrar}
          style={{
            position: 'absolute', top: '12px', right: '12px',
            background: 'rgba(0,0,0,0.6)', border: 'none', color: 'white',
            width: '32px', height: '32px', borderRadius: '50%', fontSize: '1rem',
            cursor: 'pointer', zIndex: 10,
          }}
        >✕</button>

        <img src={personaje.image} alt={personaje.name} style={{ width: '100%', maxHeight: '280px', objectFit: 'cover' }} />

        <div style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#97ce4c', marginBottom: '16px' }}>{personaje.name}</h2>

          {filas.map(fila => (
            <div key={fila.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #2d3a47', fontSize: '0.9rem' }}>
              <span style={{ color: '#aaa' }}>{fila.label}</span>
              <span style={{ color: 'white', fontWeight: '600', textAlign: 'right', maxWidth: '60%' }}>{fila.valor}</span>
            </div>
          ))}

          <button
            onClick={handleFav}
            style={{
              marginTop: '20px', width: '100%', padding: '12px',
              border: '2px solid #97ce4c', borderRadius: '12px',
              background: esFav ? '#97ce4c' : 'none',
              color: esFav ? '#0b0c10' : '#97ce4c',
              fontSize: '1rem', fontWeight: '700', cursor: 'pointer',
            }}
          >
            {esFav ? '⭐ Quitar de favoritos' : '🤍 Añadir a favoritos'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── COMPONENTE PRINCIPAL ──────────────────────────────────
const Personajes = () => {
  const [personajes, setPersonajes]     = useState([]);
  const [paginaActual, setPaginaActual] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [cargando, setCargando]         = useState(false);
  const [error, setError]               = useState('');
  const [busqueda, setBusqueda]         = useState('');
  const [estado, setEstado]             = useState('');
  const [especie, setEspecie]           = useState('');
  const [modalPersonaje, setModalPersonaje] = useState(null);
  const [debounceTimer, setDebounceTimer]   = useState(null);

  const fetchPersonajes = useCallback(async (pagina, limpiar, nombre, est, esp) => {
    setCargando(true);
    setError('');

    const params = new URLSearchParams({ page: pagina });
    if (nombre) params.append('name', nombre);
    if (est)    params.append('status', est);
    if (esp)    params.append('species', esp);

    try {
      const res  = await fetch(`https://rickandmortyapi.com/api/character?${params}`);
      if (!res.ok) {
        if (res.status === 404) {
          if (limpiar) setPersonajes([]);
        } else {
          throw new Error(`Error ${res.status}: no se pudo conectar con la API`);
        }
        return;
      }
      const data = await res.json();
      setTotalPaginas(data.info.pages);
      setPaginaActual(pagina);
      setPersonajes(prev => limpiar ? data.results : [...prev, ...data.results]);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  // Carga inicial
  useEffect(() => {
    fetchPersonajes(1, true, '', '', '');
  }, [fetchPersonajes]);

  // Búsqueda con debounce
  const handleBusqueda = (valor) => {
    setBusqueda(valor);
    clearTimeout(debounceTimer);
    setDebounceTimer(setTimeout(() => {
      fetchPersonajes(1, true, valor, estado, especie);
    }, 400));
  };

  const handleEstado = (valor) => {
    setEstado(valor);
    fetchPersonajes(1, true, busqueda, valor, especie);
  };

  const handleEspecie = (valor) => {
    setEspecie(valor);
    fetchPersonajes(1, true, busqueda, estado, valor);
  };

  const cargarMas = () => {
    fetchPersonajes(paginaActual + 1, false, busqueda, estado, especie);
  };

  const inputStyle = {
    padding: '10px 16px', borderRadius: '10px', border: '2px solid #1f2833',
    background: '#1f2833', color: 'white', fontSize: '0.95rem', outline: 'none',
  };

  return (
    <div style={{ padding: '24px', paddingTop: '72px' }}>
      <h1 style={{ fontSize: '1.6rem', color: '#97ce4c', marginBottom: '24px' }}>👾 Personajes</h1>

      {/* Filtros */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
        <input
          type="text" value={busqueda} placeholder="🔍 Buscar personaje..."
          onChange={e => handleBusqueda(e.target.value)}
          style={{ ...inputStyle, flex: 1, minWidth: '200px' }}
        />
        <select value={estado} onChange={e => handleEstado(e.target.value)} style={inputStyle}>
          <option value="">Todos los estados</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
        <select value={especie} onChange={e => handleEspecie(e.target.value)} style={inputStyle}>
          <option value="">Todas las especies</option>
          <option value="Human">Humano</option>
          <option value="Alien">Alien</option>
          <option value="Robot">Robot</option>
          <option value="Animal">Animal</option>
        </select>
      </div>

      {/* Spinner */}
      {cargando && personajes.length === 0 && (
        <p style={{ textAlign: 'center', padding: '48px', color: '#97ce4c', fontSize: '1.1rem' }}>🛸 Cargando personajes...</p>
      )}

      {/* Error */}
      {error && (
        <p style={{ textAlign: 'center', padding: '32px', color: '#e74c3c', background: '#1f2833', borderRadius: '12px' }}>⚠️ {error}</p>
      )}

      {/* Sin resultados */}
      {!cargando && !error && personajes.length === 0 && (
        <p style={{ textAlign: 'center', padding: '48px', color: '#555' }}>😕 No se encontraron personajes</p>
      )}

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {personajes.map(p => (
          <Card key={p.id} personaje={p} onVerDetalle={setModalPersonaje} />
        ))}
      </div>

      {/* Cargar más */}
      {paginaActual < totalPaginas && !cargando && (
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <button
            onClick={cargarMas}
            style={{ padding: '14px 40px', background: '#97ce4c', color: '#0b0c10', border: 'none', borderRadius: '50px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' }}
          >
            {cargando ? '⏳ Cargando...' : 'Cargar más personajes'}
          </button>
        </div>
      )}

      {/* Modal */}
      {modalPersonaje && (
        <Modal personaje={modalPersonaje} onCerrar={() => setModalPersonaje(null)} />
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Personajes />);
