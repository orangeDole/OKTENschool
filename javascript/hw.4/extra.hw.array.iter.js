
////// це йшло після hw3;

///#WpkK0ZH1
let arr = [1,2,3,4,5,'q','q','q','q','q',true,false];

console.log(arr);

let arr2 = [user = {name:'vova'},{name:'petia'},{skills:['js','css','html']}];
console.log(arr2[2],arr2[0],arr2[1])

let arr3 =  [2,17,13,6,22,31,45,66,100,-18];
let i = 0;
while (i < arr3.length) {
    console.log(arr3[i]);
    i++;
}
for (let i = 0 ;i< arr3.length;i++){console.log(`item:${arr3[i]}`)};

while (i < arr3.length){

if (arr3.indexOf(arr3[i]) % 2 === 0 ){
    console.log(arr3[i])
}
    i ++;
}

////////////////////////////

for (let i = 0 ; i < arr3.length ;i ++){
 
    if (arr3.indexOf(arr3[i]) % 2 === 0 ) {
        console.log(arr3[i])
    }
}
/////////////////


while ( i < arr3.length) {
    if (arr3.indexOf(arr3[i] % 2 !== 0)){
        console.log(arr3[i])
    }
    i++;
}

for (let item of arr3) {
    if (item % 3 === 0) {
        item = 'okten';
        console.log(item)
    }
}
let arr4 =  [2,17,13,6,22,31,45,66,100,-18];
let x = 10;

while(x > 0) {
    x--;
    console.log(arr4[x])
}


const arr5 = [1,2,3,4,5,6,7,8,9,10]
for (let item of arr5){
    console.log(item)
    console.log(item * item + 1)
}



const arr6 = ['q','w','e','r','e','d','s','z','x','c']
for (let i = 0  ; i < arr6.length ;i++){
    console.log(arr6[i])
}


const arr7 = [undefined,null,NaN,1,'1',true,false,1+'1','hello','23'+1];
for (let i = 0 ; i <arr7.length ;i ++){
    console.log(arr7[i])
}


const arr8 = ['qwe','qwe','qwe',true,false,true,null,undefined,NaN];
for (let item of (arr8)){
    console.log(typeof item)
}

for (let item of arr8){
    if (typeof item === "string"){
        console.log(`item string ${item}`)
    }
}


//#0pm3EyTKy9
const arr9 = [];   
arr9[0] = 1;
arr9[1] = 2;
arr9[2] = 3;
arr9[3] = '4';
arr9[4] = '55';
arr9[5] = true;
arr9[6] = false;
arr9[7] = null;
arr9[8] = undefined;
arr9[9] = NaN;





for (let item of arr9){console.log(item)}



///#mDMWMW5a

for (let i = 0 ; i <= 10 ; i++){
    console.log(`step ${i}`) ///що мені зробити з document write?
}

for (let i = 0 ; i<= 100 ; i+=2){
    console.log(`step ${i}`)
}

for (let i = 1 ; i<= 100 ;i ++){
    if (i % 2 === 0 ){
        console.log(i)
    }
}

for (let i = 1 ; i<= 100 ; i ++){
    if (i % 2 !== 0 ){
        console.log(i)
    }
}
/////////  #Tfrwls7FM


////////// #reLkOkTB29Q

let bookStore = [
{name:'PALA-Qw',cout:100,authors:['Rich'],genre:['Action and adventure','Romance ']},
{name:'Zizo-Qw',cout:150,authors:['RichMOND','JT'],genre:['Action ','Romance ']},
{name:'Pamal-Qw',cout:250,authors:['Richard','Pepe','ZIZI'],genre:[' adventure','Romance ']},
{name:'Robert-Ger',cout:50,authors:['msVova','Bober','Borjomi'],genre:['Fantasy' , 'Science' ,'Comedy ','Historical ']},
{name:'Ashley-Fge',cout:130,authors:['Alien','Sprite'],genre:['Biography ','Autobiography ','Memoir ']},
{name:'Hanry-Zqwer',cout:450,authors:['Pepa'],genre:['Self-help','Travel ','Essays ']},
]
let max = 50;
let maxGenre = bookStore[0].genre.length;
let bookLng  = 1;

for (let item of bookStore){

if (max < item.cout){
    max = item.cout;

}
if (item.name.length > bookLng) {
    bookLng = item.name.length;
}


if (item.genre.length  > maxGenre){
    maxGenre = item.genre.length;

    console.log(`book with max genres ${item.name} : ${item.genre}`)
}


}
    for (let item of bookStore) {

        if(item.cout == max){
            console.log(`the biggest book is ${item.name}`)
        }

        if (bookLng == item.name.length){
            console.log(`book with the longest name ${item.name}`)
        }

        if (item.authors.length == 2){
            console.log(`book that wrote two authors ${item.name}`)
        }

        if (item.authors.length == 1 ){
            console.log(`book that wrote one author ${item.name}`)
        }
    }


    let arr10  = [];
    let arr11  = [];
    let arr12  = [];
    let arr13  = [];
    let arr14  = [];
    let arr15  = [];

    for (let i = 1 ; i <= 100 ;i ++){ ///. заповнити його 50 парними числами за допомоги циклу.
         if (i % 2 == 0) {
            arr10[arr10.length] = i

         }
    }

     for (let i = 1 ; i <= 100 ;i ++){//заповнити його 50 непарними числами за допомоги циклу.


         if (i % 2 !== 0) {
            arr11[arr11.length] = i

         }
    }
  
    for (let i = 1 ; i <= 20 ;i ++){ //Заповнити масив 20-ма рандомними числами. (Google: Generate random number JS)


    let item = Math.floor(Math.random()* 250);
        arr12[arr12.length]  = item;
    }


    for (let i  = 1 ; i <= 20 ; i++) {
        let item = Math.floor(Math.random()* (8,732))
// d. Заповнити масив 20-ма рандомними числами в діапазоні від 8 до 732 (Google: Generate random number JS)


        arr13[arr13.length] = item;
    }


    for (let i = 0 ; i <= arr10.length;i+=3) {
        // 2. Вивести за допомогою console.log кожен третій елемент
console.log(arr10[i])
    }

    for (let i = 0 ; i<= arr10.length;i+=3) {
        if (arr10[i] % 2 === 0) {
            console.log(arr10[i])
            // 3. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним.


        }
    }


    /// 4. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним, та записати їх в новий масив
let xxx =[ 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
for (let i  = 0 ; i< xxx.length ;i +=3) {

    if (xxx[i] % 2 === 0){
            console.log(xxx[i])
            arr14[arr14.length] = xxx[i];

    }
}

//////// 5. Вивести кожен елемент масиву, сусід справа якого є парним

let array16 =  [ 1, 2, 3, 5, 7, 9, 56, 8, 67 ] ;

for (let i = 0 ; i < array16.length;i++) {
let item2 = i+1;

if (array16[item2] % 2 === 0 ){
    console.log(`item: ${array16[i]}`);
}

}
/// 6. Є масив з числами [100,250,50,168,120,345,188], 
// Які характеризують вартість окремої покупки. Обрахувати середній чек.
let arr17 = [100,250,50,168,120,345,188];
let sum = 0;

for (let i = 1 ; i < arr17.length;i++) {
    sum += arr17[i];
}
    console.log(`avg number ${ sum / arr17.length}`)

    //////
    //// 7. Створити масив з рандомними значеннями,
    ////  помножити всі його елементи на 5 та перемістити їх в інший масив.

    let arr18 = []
    for (let i = 0 ; i<= 10 ;i++){
        let element = Math.floor(Math.random()* 10) * 5;
        arr18[arr18.length] = element;
    }
//////////
//  8. Створити масив з будь-якими значеннями (стрінги, числа, і тд…). пройтись по ньому, і,
// якщо елемент є числом, додати його в інший масив.

let arr19 = [1,2,3,4,'qwe',NaN,];
let arr20 =[];
for (let item of arr19){
    if (typeof item === 'number') {
        arr20[arr20.length] = item;
    }
}

//////////////////////////
////– Дано 2 масиви з рівною кількістю об’єктів.
let usersWithId = [

    {id: 1, name: 'vasya', age: 31, status: false},

    {id: 2, name: 'petya', age: 30, status: true},

    {id: 3, name: 'kolya', age: 29, status: true},

    {id: 4, name: 'olya', age: 28, status: false}

];

let citiesWithId = [

    {user_id: 3, country: 'USA', city: 'Portland'},

    {user_id: 1, country: 'Ukraine', city: 'Ternopil'},

    {user_id: 2, country: 'Poland', city: 'Krakow'},

    {user_id: 4, country: 'USA', city: 'Miami'}

];

let arr21 = [];
for (let item1 of  usersWithId) {

for (let item2 of citiesWithId) {

   if (item1.id == item2.user_id) {
    arr21[arr21.length] = {
        id:item1.id,name:item1.name
        ,age:item1.age,status:item1.status
        ,adress:{user_id:item2.user_id,country:item2.country,city:item2.city}}
   }
}
}

///////////////////
//////– Взяти масив з 10 чисел або створити його. Створити 2-й порожній масив. 
// За допомогою будь-якого циклу скопіювати значення одного масиву в інший.
let arr22 = [1,2,3,4,5,6,7,8,9,0];
let arr23 =[];

arr23 = arr22;
/// ?? не зрозумів задачі ..

//– Дано масив: [ ‘a’, ‘b’, ‘c’] . За допомогою циклу for зібрати всі букви в слово.
let arr24 = ['a','b','c'];
    let word = '';

for (let i = 0 ; i < arr24.length;i++){
    word += arr24[i]
}

let q = 0;
let word2 = '';
while (q < arr24.length) {
    word2 += arr24[q];
    q++;

}

let word3 = '';

for (let item of arr24){
    word3 += item;
}

