let nota_1 = Number(window.prompt('Informe sua nota: '));
    let nota_2 = Number(window.prompt('Informe sua nota: '));
    let nota_3 = Number(window.prompt('Informe sua nota: '));
    let nota_4 = Number(window.prompt('Informe sua nota:' )) ;
    let media = (nota_1 + nota_2 + nota_3 + nota_4) / 4
    if (media >= 7){
        alert('Sua média é igual á ='+ media + ' ' + ','+  'Voce está Aprovado');
    }else{
        alert('Sua média é igual á = '+ media + ' '+  ',' + 'Voce está Reprovado');
    }