 let array = [{currency:'USD',value:25},{currency:'EUR',value:42}];
 
 function exchange (sumUAH,currencyValues,exchangeCurrency){

    if (exchangeCurrency === "USD" || exchangeCurrency === "EUR"){

for (let item of currencyValues) {

    if (item.currency === exchangeCurrency) {
let res = Math.floor(sumUAH / item.value);
console.log(`your exchange for ${sumUAH}:UAH TO currency:${exchangeCurrency} :${res}${exchangeCurrency}`)
    }
}  
   
}  else{

    console.log("wrong type")
}
 }

 exchange(1000,array,"EUR")


