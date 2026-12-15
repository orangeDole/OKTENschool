
////TASK :1
let block = document.getElementById("cont");
let value = 100;


let  arr ;

if (localStorage.getItem("timeList")) {
 arr = JSON.parse(localStorage.getItem("timeList"))
} else{
    arr = [];
}
    arr.push(new Date().getSeconds());

    localStorage.setItem("timeList",JSON.stringify(arr))
    localStorage.getItem("timeList")




if (arr.at(-1) - arr.at(-2) > 10 || arr.at(-2) - arr.at(-1) > 10){

let val = +localStorage.getItem("number");
localStorage.setItem("number",val += 10);


localStorage.getItem("sum");
localStorage.setItem("sum",value += val);
block.textContent = `${value}:uah`


} else{
let val = localStorage.getItem("sum");
block.textContent = `${+val}:uah`;
}

///////////////////////////////////////////////////


//task:2;
let cont2 = document.getElementById("cont2");
let arr_Task2 = [];


 let my_list =  localStorage.getItem("array_list");

for (let i = 0 ; i <= 100; i++){////creating array
  arr_Task2.push(`element:${i}`)
}

for (let i = 1 ; i < 10;i++){
  const el = document.createElement("span"); /// append DOM
        el.textContent = arr_Task2[i];

    cont2.append(el);    
}


const btn_prev= document.getElementById("prev");
const btn_next= document.getElementById("next");



  let array_elements=[];/// 
  let counter   = 0;    ///FOR BTN next
  let counter2  = 11;   ///

btn_next.addEventListener("click",function (){
  if (counter2 >= 100) {
    return 0;
  } else{
    counter  += 10;
    counter2 += 10;


 array_elements = arr_Task2.slice(counter,counter2);

for (let item of array_elements){
    const element = document.createElement("span");
    element.textContent = item
    cont2.append(element)}

  }  
}


);



btn_prev.addEventListener("click",function (){
  let arr  = [];

  let cont  = cont2.querySelectorAll('span');// div CONT []
  
 for (let i = 0 ; i < cont.length;i++){
  arr.push(cont[i])

 }
let current = arr.indexOf(arr.at(-1));/// index of the last element
let prev_counter = current - 10; /// last element - 10;


for (let i = current; i >= prev_counter; i --){

  if (cont.length <= 10){
          return 0;
  }
   else{cont2.removeChild(arr[i])}
  }
})

