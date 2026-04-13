import { useState, useEffect } from 'react';

export default function PuxadorInfinito() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(res => res.json())
      .then(info => setDados(info));
  }, []);

  return <div>Posts carregados: {dados.length}</div>;
}
