const wait = (ms, fail = false) => {
  return new Promise((resolve, reject) => {
    console.log(`Waiting for ${ms} milliseconds...`);

    setTimeout(() => {
      if (fail) {
        reject(new Error(`Failed after ${ms} milliseconds`));
      } else {
        resolve(`Completed after ${ms} milliseconds`);
      }
    }, ms);
  });
};

wait(2000)
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error.message);
  });

const wait2 = (ms) => {
  console.log(`Iniciando espera de ${ms} milisegundos...`);
  setTimeout(() => {
    console.log(`Executando após ${ms} milisegundos`);
  });
  console.log(`Fim da execução da função`);
};

wait2(2000);
