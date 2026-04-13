import CartaoUsuario from './components/ex1_CartaoUsuario'
import ContadorTravado from './components/ex2_ContadorTravado'
import ListaInvisivel from './components/ex3_ListaInvisivel'
import PainelAlunos from './components/ex4_PainelAlunos'
import ListagemAntiga from './components/ex5_ListagemAntiga'
import AlertaPerigoso from './components/ex6_AlertaPerigoso'
import BuscaSegura from './components/ex7_BuscaSegura'
import Mural from './components/ex8_Mural'
import PuxadorInfinito from './components/ex9_PuxadorInfinito'
import CaixaVermelha from './components/ex10_CaixaVermelha'
import AtualizaOcupacao from './components/ex11_AtualizaOcupacao'
import Catalogo from './components/ex12_Catalogo'
import PainelVip from './components/ex13_PainelVip'
import DepositoDuplo from './components/ex14_DepositoDuplo'
import BuscaAtenta from './components/ex15_BuscaAtenta'
import './App.css'

const exercicios = [
  { id: 1, titulo: "1. Cartão sem Nome", componente: <CartaoUsuario nomePerfil="João" idade={25} /> },
  { id: 2, titulo: "2. Tela Congelada", componente: <ContadorTravado /> },
  { id: 3, titulo: "3. Retorno Invisível", componente: <ListaInvisivel /> },
  { id: 4, titulo: "4. Objeto Ilegível", componente: <PainelAlunos /> },
  { id: 5, titulo: "5. For Proibido", componente: <ListagemAntiga /> },
  { id: 6, titulo: "6. Botão Explosivo", componente: <AlertaPerigoso /> },
  { id: 7, titulo: "7. Teclado Mudo", componente: <BuscaSegura /> },
  { id: 8, titulo: "8. Vetor Teimoso", componente: <Mural /> },
  { id: 9, titulo: "9. Ataque DDoS", componente: <PuxadorInfinito /> },
  { id: 10, titulo: "10. CSS Sintático", componente: <CaixaVermelha /> },
  { id: 11, titulo: "11. Objeto Apagado", componente: <AtualizaOcupacao /> },
  { id: 12, titulo: "12. Chaveiro Perdido", componente: <Catalogo /> },
  { id: 13, titulo: "13. Renderização Condicional", componente: <PainelVip isVip={true} /> },
  { id: 14, titulo: "14. Somador Ansioso", componente: <DepositoDuplo /> },
  { id: 15, titulo: "15. Sensor Desligado", componente: <BuscaAtenta /> }
]

function App() {
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Revisão Prática Intensiva - React</h1>
      </div>
      <div className="exercicios-grid">
        {exercicios.map(ex => (
          <div key={ex.id} className="exercicio-card">
            <h2 className="exercicio-titulo">{ex.titulo}</h2>
            <div className="exercicio-conteudo">
              {ex.componente}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
