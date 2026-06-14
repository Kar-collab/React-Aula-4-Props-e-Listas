import React from 'react';

// ==========================================
// COMPONENTES AUXILIARES (BOAS PRÁTICAS)
// ==========================================

// Ex 1, 2 e 8: Componente focado, usando desestruturação e valor padrão (preço = 0)
function CardProduto({ nome, preco = 0, aoClicar }) {
  return (
    <div style={{ border: '1px solid #cccccc', padding: '15px', margin: '10px 0', borderRadius: '6px', backgroundColor: '#ffffff' }}>
      <h3>{nome}</h3>
      <p>Preço: R$ {preco.toFixed(2)}</p>
      {/* Ex 2: Executando a função passada por prop ao clicar */}
      <button onClick={() => aoClicar(nome)} style={{ padding: '5px 10px', cursor: 'pointer' }}>
        Ver Detalhes
      </button>
    </div>
  );
}

// Ex 6: Componente Contêiner utilizando a prop 'children'
function Painel({ children }) {
  return (
    <div style={{ background: '#f8e0eb', padding: '20px', borderRadius: '8px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', color: '#0a0202' }}>Atividade Prática - Aula 4</h2>
      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />
      {children}
    </div>
  );
}

// ==========================================
// COMPONENTE PRINCIPAL (APP)
// ==========================================
export default function App() {
  
  // Base de dados simulada
  const listaAlunosIniciais = [
    { id: 1, nome: 'Ana', nota: 8.5 },
    { id: 2, nome: 'Bruno', nota: 4.2 },
    { id: 3, nome: 'Carlos', nota: 7.0 },
    { id: 4, nome: 'Diana', nota: 5.5 },
    { id: 5, nome: 'Eduardo', nota: 9.0 },
  ];

  const listaProdutosIniciais = [
    { id: 101, nome: 'Teclado Mecânico', preco: 250 },
    { id: 102, nome: 'Mouse Gamer', preco: 150 },
    { id: 103, nome: 'Monitor 24"', preco: 890 },
  ];

  // Função de disparo para o Ex 2
  const lidarComClique = (nomeProduto) => {
    alert(`Detalhes do produto: ${nomeProduto}`);
  };

  // Ex 9: Lógica de Ordenação de produtos por preço
  const produtosOrdenados = [...listaProdutosIniciais].sort((a, b) => a.preco - b.preco);

  return (
    <Painel> {/* Ex 6: Uso do wrapper children */}
      
      {/* ----------------------------------------------------------- */}
      {/* SEÇÃO: EXERCÍCIO 3, 4 e 5 (LISTA COMPLETA COM BADGES) */}
      {/* ----------------------------------------------------------- */}
      <section>
        <h3>Exercício 3, 4 e 5: Listagem Geral de Alunos</h3>
        <ul>
          {/* Ex 3: Renderizando lista com map() */}
          {listaAlunosIniciais.map((aluno) => (
            // Ex 4: Identificador único estável (key)
            <li key={aluno.id} style={{ marginBottom: '10px' }}>
              {aluno.nome} — Nota: {aluno.nota}
              
              {/* Ex 5: Renderização condicional via operador ternário */}
              {aluno.nota >= 6 ? (
                <span style={{ marginLeft: '10px', padding: '2px 6px', background: '#096e21', color: '#ffffff', borderRadius: '4px', fontSize: '0.85rem' }}>
                  Aprovado
                </span>
              ) : (
                <span style={{ marginLeft: '10px', padding: '2px 6px', background: '#b90312', color: '#ffffff', borderRadius: '4px', fontSize: '0.85rem' }}>
                  Reprovado
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />

      {/* ----------------------------------------------------------- */}
      {/* SEÇÃO: EXERCÍCIO 7 (FILTRO AVANÇADO) */}
      {/* ----------------------------------------------------------- */}
      <section>
        <h3>Exercício 7: Filtro - Apenas Alunos Aprovados (Nota &gt;= 6)</h3>
        <ul>
          {/* Aplicando o .filter() antes do .map() para eliminar a redundância */}
          {listaAlunosIniciais
            .filter(aluno => aluno.nota >= 6)
            .map((aluno) => (
              <li key={aluno.id} style={{ color: 'green', fontWeight: '500', marginBottom: '5px' }}>
                {aluno.nome} {aluno.nota} - Aprovado(a)
              </li>
            ))}
        </ul>
      </section>

      <hr style={{ margin: '20px 0', borderColor: '#ddd' }} />

      {/* ----------------------------------------------------------- */}
      {/* SEÇÃO: EXERCÍCIO 9 e 10 (ORDENAÇÃO E VALIDAÇÃO DE LISTA) */}
      {/* ----------------------------------------------------------- */}
      <section>
        <h3>Exercício 9 e 10: Produtos (Ordenados por Preço)</h3>
        
        {/* Ex 10: Boa prática de validação de dados antes do map() */}
        {produtosOrdenados.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>Mensagem: Lista de produtos vazia.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {produtosOrdenados.map((produto) => (
              <CardProduto
                key={produto.id}         
                nome={produto.nome}       
                preco={produto.preco}     
                aoClicar={lidarComClique} 
              />
            ))}
          </div>
        )}
      </section>

    </Painel>
  );
}