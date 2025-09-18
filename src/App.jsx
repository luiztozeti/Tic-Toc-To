import React, { useState, useEffect } from 'react';
import Tabuleiro from './componentes/Tabuleiro';
import Historico from './componentes/Historico';
import { Container, Row, Col } from 'react-bootstrap';

function calcularVencedor(quadrados) {
  const linhas = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let linha of linhas) {
    const [a, b, c] = linha;
    if (quadrados[a] && quadrados[a] === quadrados[b] && quadrados[a] === quadrados[c]) {
      return quadrados[a];
    }
  }
  return null;
}

function App() {
  const [historico, setHistorico] = useState([Array(9).fill(null)]);
  const [passoAtual, setPassoAtual] = useState(0);
  const xEhProximo = passoAtual % 2 === 0;
  const quadrados = historico[passoAtual];
  const vencedor = calcularVencedor(quadrados);

  useEffect(() => {
    if (!vencedor) return;

    const runConfetti = () => {
      const params = {
        particleCount: 500,
        spread: 90,
        startVelocity: 70,
        origin: { x: 0, y: 0.5 },
        angle: 45
      };
      if (typeof window !== 'undefined' && window.confetti) {
        window.confetti(params);
        window.confetti({ ...params, origin: { x: 1, y: 0.5 }, angle: 135 });
      }
    };

    if (typeof window !== 'undefined' && window.confetti) {
      runConfetti();
      return;
    }

    const scriptId = 'canvas-confetti-cdn';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js';
      script.async = true;
      script.onload = () => {
        runConfetti();
      };
      document.body.appendChild(script);
    } else {
      setTimeout(() => {
        if (window.confetti) runConfetti();
      }, 200);
    }
  }, [vencedor]);

  function lidarComClique(i) {
    const historicoAteAgora = historico.slice(0, passoAtual + 1);
    const quadradosAtual = [...historicoAteAgora[historicoAteAgora.length - 1]];
    if (vencedor || quadradosAtual[i]) return;
    quadradosAtual[i] = xEhProximo ? 'X' : 'O';
    setHistorico([...historicoAteAgora, quadradosAtual]);
    setPassoAtual(historicoAteAgora.length);
  }

  function irPara(passo) {
    setPassoAtual(passo);
  }

  let status;
  if (vencedor) {
    status = `Vencedor: ${vencedor}`;
  } else if (!quadrados.includes(null)) {
    status = 'Empate!';
  } else {
    status = `Próximo jogador: ${xEhProximo ? 'X' : 'O'}`;
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col xs={12} sm={8} md={6}>
          <h3 className="text-center mb-4">Jogo da Velha</h3>
          <div className="d-flex justify-content-center mb-3">
            <Tabuleiro quadrados={quadrados} aoClicarNoQuadrado={lidarComClique} />
          </div>
          <h6 className="text-center mb-4">{status}</h6>
          <Historico historico={historico} irPara={irPara} />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
