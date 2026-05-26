import { useState } from 'react';
import './Contador.css';

function Contador() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount((valorAtual) => valorAtual + 1);
  };

  const limpar = () => {
    setCount(0);
  };

  return (
    <section className="contador" aria-label="Contador de cliques">
      <p className="contador-valor">Cliques: {count}</p>
      <div className="contador-acoes">
        <button className="contador-botao" type="button" onClick={incrementar}>
          Clique aqui
        </button>
        <button
          className="contador-botao contador-botao-limpar"
          type="button"
          onClick={limpar}
        >
          Limpar
        </button>
      </div>
    </section>
  );
}

export default Contador;