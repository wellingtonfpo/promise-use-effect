import { useState, useEffect } from 'react';

function Timer() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    console.log('Iniciando o Timer');

    const intervalId = setInterval(() => {
      setSegundos((s) => s + 1);
    }, 1000);

    return () => {
      console.log('Limpando o Timer');
      clearInterval(intervalId);
    };
  }, []);

  return (
    <>
      <h1>Timer: {segundos} segundos</h1>
    </>
  );
}

export default Timer;
