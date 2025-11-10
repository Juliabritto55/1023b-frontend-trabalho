import './App.css'
import api from './api/api'
//useffect
import { useState, useEffect } from 'react'
type JogoType = {
  _id: string,
  nome: string,
  preco: number,
  urlfoto: string,
  descricao: string
}
function App() {
  const [jogos, setJogos] = useState<JogoType[]>([])
  useEffect(() => {
    api.get("/jogos")
      .then((response) => setjogos(response.data))
      .catch((error) => console.error('Error fetching data:', error))
  }, [])
  function handleForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const data = {
      titulo: formData.get('nome') as string,
      preco: Number(formData.get('preco')),
      imagem: formData.get('imagem') as string,
      descricao: formData.get('descricao') as string
    }
    api.post("/jogos",data)
    .then((response) => setJogos([...jogos, response.data]))
    .catch((error) => {
      console.error('Error posting data:', error)
      alert('Error posting data:'+error?.mensagem)
    })
    form.reset()
  }
  function adicionarCarrinho(jogoId: string) {
    api.post('/adicionarItem',{ jogoId , quantidade:1 })
    .then(()=>alert("Jogo adicionando no carrinho!"))
    .catch((error) => {
      console.error('Error posting data:', error)
      alert('Error posting data:'+error?.mensagem)
    })
  }
  return (
    <>
      <div>Cadastro de Produtos</div>
      <form onSubmit={handleForm}>
        <input type="text" name="titulo" placeholder="Titulo" />
        <input type="number" name="preco" placeholder="Preço" />
        <input type="text" name="descricao" placeholder="Descrição" />
        <input type="text" name="imagem" placeholder="Imagem" />
        <button type="submit">Cadastrar</button>
      </form>
      <div>Lista de Jogos</div>
      {
        jogos.map((jogo) => (
          <div key={jogo._id}>
            <h2>{jogo.nome}</h2>
            <p>R$ {jogo.preco}</p>
            <p>{jogo.descricao}</p>
            <img src={jogo.urlfoto} alt={jogo.nome} width="200" />
            <button onClick={()=>adicionarCarrinho(jogo._id)}>Adicionar ao carrinho</button>
          </div>
        ))
      }
    </>
  )
}

export default App
