import React from 'react';
import { ListGroup, Button } from 'react-bootstrap';

function Historico({ historico, irPara }) {
  return (
    <ListGroup>
      {historico.map((passo, movimento) => (
        <ListGroup.Item key={movimento} className="d-flex justify-content-center">
          <Button
            variant="link"
            onClick={() => irPara(movimento)}
            className="text-decoration-none"
          >
            {movimento === 0 ? 'Ir para o início do jogo' : `Ir para a jogada #${movimento}`}
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

export default Historico;
