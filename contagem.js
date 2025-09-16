let numero = Number(window.prompt('Informe seu Número'));

for (let i = numero; i >= 0; i--) {
    setTimeout(() => {
        console.log(i);
        if (i === 0) {
            console.log("Acabou!");
        }
    }, (numero - i) * 1000);
}
