import React from 'react';
import Quadrado from './Quadrado';

function Tabuleiro({ quadrados, aoClicarNoQuadrado }) {
  return (
    <div className="d-flex flex-column">
      {[0, 1, 2].map(linha => (
        <div key={linha} className="d-flex">
          {[0, 1, 2].map(coluna => {
            const idx = linha * 3 + coluna;
            return (
              <Quadrado
                key={idx}
                valor={quadrados[idx]}
                aoClicar={() => aoClicarNoQuadrado(idx)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Tabuleiro;
