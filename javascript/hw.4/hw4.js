 let x = [{currency:'USD',value:25},{currency:'EUR',value:42}];
 
 function exchange (sumUAH,currencyValues,exchangeCurrency){

    
return   exchangeCurrency === 'USD' ? (sumUAH / currencyValues[0].value) : false
              ||
         exchangeCurrency == 'EUR'  ? (Math.floor(sumUAH / currencyValues[1].value)) : false;


 }

 let result = exchange(10000,x,'USD')


 console.log(result)