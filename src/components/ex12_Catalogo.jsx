export default function Catalogo({ produtos }) {
  const produtosDefault = [
    { id: 1, nome: "Produto A" },
    { id: 2, nome: "Produto B" },
    { id: 3, nome: "Produto C" }
  ];

  const lista = produtos || produtosDefault;

  return (
    <ul>
      {lista.map((item) => (
        <li key={item.id}>{item.nome}</li>
      ))}
    </ul>
  );
}
