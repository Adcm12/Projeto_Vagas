import { useState } from 'react';

const Listagem = () => {
  // Solución definitiva al aviso de ESLint: cargamos directo al inicializar el estado
  const [reservas] = useState(() => {
    const dados = localStorage.getItem('reservas');
    return dados ? JSON.parse(dados) : [];
  });

  const TOTAL_VAGAS = 192; // Definición de 192 vagas estáticas

  return (
    <div className="card">
      <h2>Status das Vagas (Total: {TOTAL_VAGAS})</h2>
      
      <div className="legendas">
        <span className="legenda">
          <div className="cor-box livre" style={{ backgroundColor: '#28a745' }}></div> 
          Disponível
        </span>
        <span className="legenda">
          <div className="cor-box ocupada" style={{ backgroundColor: '#dc3545' }}></div> 
          Ocupada
        </span>
      </div>

      <div className="grid-vagas">
        {Array.from({ length: TOTAL_VAGAS }, (_, i) => {
          const vagaNum = (i + 1).toString();
          const reserva = reservas.find(r => r.vaga === vagaNum);
          
          return (
            <div 
              key={vagaNum} 
              className={`vaga ${reserva ? 'ocupada' : 'livre'}`}
            >
              {vagaNum}
              {reserva && <span className="vaga-info">{reserva.placa}, {reserva.nome}, {reserva.modelo}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Listagem;