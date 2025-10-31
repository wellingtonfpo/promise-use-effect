import { useState, useEffect } from 'react';

function SearchAddress() {
  const [address, setAddress] = useState(null);
  const [cep, setCep] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setAddress(null);
    setError(null);

    if (cep.length !== 8) {
      return;
    }

    const fetchCEP = async () => {
      try {
        setLoading(true);

        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        console.log(response);

        if (data.erro) {
          throw new Error('CEP não encontrado.');
        }
        setAddress(data);
        setError(null);
      } catch (error) {
        setError(error.message);
        setAddress(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCEP();
  }, [cep]);

  const handleChange = (e) => {
    const cepLimpo = e.target.value.replace(/\D/g, '');
    setCep(cepLimpo);
  };

  return (
    <>
      <h2>Busque um endereço pelo CEP</h2>
      <input
        type='text'
        value={cep}
        onChange={handleChange}
        placeholder='Digite o CEP (apenas números)'
        maxLength={8}
        style={{ fontSize: '1rem', padding: '8px' }}
      />

      {loading && <p>Buscando endereço...</p>}

      {error && <p>{error}</p>}

      {address && (
        <div
          style={{
            marginTop: '20px',
            border: '1px solid #ccc',
            padding: '10px',
          }}
        >
          <h3>Endereço encontrado</h3>
          <p>
            <strong>CEP:</strong> {address.cep}
          </p>
          <p>
            <strong>Logradouro:</strong> {address.logradouro}
          </p>
          <p>
            <strong>Bairro:</strong> {address.bairro}
          </p>
          <p>
            <strong>Cidade:</strong> {address.cidade}
          </p>
          <p>
            <strong>Estado (UF):</strong> {address.uf}
          </p>
        </div>
      )}
    </>
  );
}

export default SearchAddress;
