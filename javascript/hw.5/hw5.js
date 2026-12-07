let currencyArray = [{currency:'USD',value:40},{currency:'EUR',value:42}];




const exchange = (sumUah,curencyVal,exchangeCurrency) =>{

const counter = ()=>{
    for (let item of curencyVal){

if (item.currency ===  exchangeCurrency){
    let result = Math.floor(sumUah / item.value);
    console.log(`Your exchange for UAH:${sumUah} => ${exchangeCurrency}:${result}`)
}
    }
}

switch(exchangeCurrency){

    case "USD":
        counter();
        break;

     case "EUR":

        counter();
        break;   

        default:
            console.log("wrong type");
}



}



exchange(10000,currencyArray,"EUR")