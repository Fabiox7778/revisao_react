import { useState, useEffect } from 'react';

export default function BuscaAtenta() {
  const [termo, setTermo] = useState('Martelo');
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=3`)
      .then(res => res.json())
      .then(data => setResultados(data));
  }, [termo]);

  return (
    <div>
      <input 
        value={termo} 
        onChange={e => setTermo(e.target.value)} 
      />
      <p>Buscando por: {termo}</p>
      <p>Resultados: {resultados.length}</p>
    </div>
  );
}
