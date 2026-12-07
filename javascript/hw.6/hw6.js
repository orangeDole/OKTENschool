let cards=[];
//// саме перше  зробив через randomne наповнення - карт -щоб було більш реалістичніше  
/// для останььоі задачі прийшлось зробити статичний масив cardsDemo-
//хоча по логіці описаного-так треба було і зробити або я не зрозумів  задачі.  - 
/// 


let cardsDemo = [
    {suit:'spade',value:10,color:'red'},
    {suit:'diamond',value:'clubs',color:'black'},
    {suit:'heart',value:'queen',color:'red'},
    {suit:'diamond',value:'king',color:'black'},
    {suit:'heart',value:'jack',color:'red'},
    {suit:'spade',value:'ace',color:'black'},
    {suit:'diamond',value:6,color:'red'},
    {suit:'spade',value:9,color:'black'},
    {suit:'clubs',value:8,color:'red'},

]


let values =[6,7,8,9,10,'ace','jack','queen','king'];    //1
let cardSuits = ['spade', 'diamond','heart', 'clubs'];//2
let color = ['red','black'];//3




for (let i = 0 ; i <= 10;i++) {

let card_value = values[Math.floor(Math.random()* values.length)]//1
let card_suit  = cardSuits[Math.floor(Math.random()* cardSuits.length)]//2
let card_color = color[Math.floor(Math.random()* color.length)]//3





cards.push({suit:card_suit,value:card_value,color:card_color}) 

}
console.log(cards)




let spade_card = cards.filter((element)=> element.suit === 'spade') // - знайти піковий туз


console.log(spade_card)

let onlySixes=[]; // - всі шістки
cards.forEach((element)=>{
    if (element.value === 6) {
        onlySixes.push(element)
    }
})
console.log(onlySixes)


/// - всі червоні карти
console.log(cards.filter((element)=> element.color === 'red'));
////
//////- всі буби
console.log(cards.filter((element)=> element.suit ==='diamond'));
/////


//// - всі трефи від 9 та більше;
let res = (cards.filter((element)=>{ 
 return element.value >= 9 || typeof element.value === 'string';

}))

//////////////////
///Взяти описану колоду карт, та за допомогою reduce "упакувати" всі карти по "мастях" в об'єкт


let types = cardsDemo.reduce((acc,el)=>{

    if (el.suit === 'spade'){
    acc.spades.push(el);
    } else if (el.suit === 'diamond'){
        acc.diamonds.push(el)
    } else if (el.suit === 'heart'){
        acc.hearts.push(el);
    } else{
        acc.clubs.push(el);
    }


return acc;
},{spades:[],diamonds:[],hearts:[],clubs:[]})


console.log(types)