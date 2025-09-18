import React from 'react';
import { Button } from 'react-bootstrap';

function Quadrado({ valor, aoClicar }) {
  return (
    <Button
      variant="outline-primary"
      onClick={aoClicar}
      className="d-flex align-items-center justify-content-center"
      style={{ width: '80px', height: '80px', fontSize: '32px', margin: '2px' }}
    >
      {valor === 'X' && <i className="bi bi-x-lg text-primary"></i>}
      {valor === 'O' && <i className="bi bi-circle text-danger"></i>}
      {!valor && ''}
    </Button>
  );
}

export default Quadrado;
