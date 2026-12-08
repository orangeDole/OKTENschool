let currencyArray = [{currency:'USD',value:40},{currency:'EUR',value:42},{currency:'PLN',value:23}];



const exchange = (sumUah,curencyVal,exchangeCurrency)=>{
    const item_to_exchange = [];

    for (let item of curencyVal){
        if (item.currency === exchangeCurrency) {
            item.exchange = Math.floor(sumUah / item.value);
            item_to_exchange.push(item)
        }
    }

if (item_to_exchange.length < 1 ) {
    return "Try again later";
}
return    item_to_exchange; 
}

let result = exchange(1000,currencyArray,'USD')

console.log(result)
