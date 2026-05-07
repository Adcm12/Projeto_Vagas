import { useState } from 'react';

const Cadastro = () => {
  const [formData, setFormData] = useState({
    placa: '', nome: '', apartamento: '', bloco: '', modelo: '', cor: '', vaga: ''
  });

  const validarPlaca = (placa) => /^[a-zA-Z]{3}-?\d[a-zA-Z0-9]\d{2}$/.test(placa);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar el formato de la placa
    if (!validarPlaca(formData.placa)) {
      alert("Erro: Placa inválida. Utilize o formato ABC-1234 ou ABC1D23.");
      return;
    }

    const reservas = JSON.parse(localStorage.getItem('reservas') || '[]');
    
    // Validar que la plaza esté disponible y exista (entre 1 y 30)
    const vagaNum = parseInt(formData.vaga, 10);
    if (isNaN(vagaNum) || vagaNum < 1 || vagaNum > 30) {
      alert("Erro: Vaga inexistente. Escolha uma vaga de 1 a 30.");
      return;
    }

    if (reservas.find(r => r.vaga === formData.vaga)) {
      alert("Erro: Esta vaga já está ocupada por outro veículo.");
      return;
    }

    // Guardar en el LocalStorage
    const nuevasReservas = [...reservas, formData];
    localStorage.setItem('reservas', JSON.stringify(nuevasReservas));
    
    // Criterio de evaluación: Imprimir en consola y pop-up de éxito
    console.log("Reserva Cadastrada com Sucesso:", formData);
    alert("Cadastro realizado com sucesso!");

    // Resetear formulario
    setFormData({ placa: '', nome: '', apartamento: '', bloco: '', modelo: '', cor: '', vaga: '' });
  };

  return (
    <div className="card">
      <h2>Nova Reserva</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          
          <div className="input-group">
            <label>Placa do Veículo</label>
            <input 
              type="text" 
              placeholder="ABC-1234" 
              value={formData.placa} 
              onChange={e => setFormData({...formData, placa: e.target.value.toUpperCase()})} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Nome do Proprietário</label>
            <input 
              type="text" 
              placeholder="Ex: Adrian Castillo"
              value={formData.nome} 
              onChange={e => setFormData({...formData, nome: e.target.value})} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Bloco / Torre</label>
            <select 
              value={formData.bloco} 
              onChange={e => setFormData({...formData, bloco: e.target.value})} 
              required
            >
              <option value="" disabled>Selecione</option>
              <option value="Torre 1">Torre 1</option>
              <option value="Torre 2">Torre 2</option>
            </select>
          </div>

          <div className="input-group">
            <label>Número do Apartamento</label>
            <input 
              type="text" 
              placeholder="Ex: 202"
              value={formData.apartamento} 
              onChange={e => setFormData({...formData, apartamento: e.target.value})} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Modelo do Veículo</label>
            <input 
              type="text" 
              placeholder="Ex: Civic"
              value={formData.modelo} 
              onChange={e => setFormData({...formData, modelo: e.target.value})} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Cor do Veículo</label>
            <input 
              type="text" 
              placeholder="Ex: Preto"
              value={formData.cor} 
              onChange={e => setFormData({...formData, cor: e.target.value})} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Número da Vaga (1 a 192)</label>
            <input 
              type="number" 
              min="1"
              max="192"
              placeholder="Ex: 5"
              value={formData.vaga} 
              onChange={e => setFormData({...formData, vaga: e.target.value})} 
              required 
            />
          </div>

        </div>
        <button type="submit" className="btn-salvar">Salvar Reserva</button>
      </form>
    </div>
  );
};

export default Cadastro;