//#I2XsG6f

 const task1 = (a,b)=> a*b;
 
 ///#ETGAxbEn8l
 const task2 = (r) => Math.PI * (r ** 2)

///#SIdMd0hQ
const task3 = (h,r) =>2 * Math.PI * r * (h+r);

////#SIdMd0hQ
let arr =[1,2,3,4,5];
const task4 = (array)=>{for (let item of array){console.log(item)}}


///#59g0IsA
const task5 = (txt)=>{
    const itemP = document.createElement("p");
    itemP.textContent = txt;
    document.body.appendChild(itemP)
}

////#hOL6126
const task6 = txt =>{ 
const ul = document.createElement("ul");
  const li1 = document.createElement("li")
  const li2 = document.createElement("li")
  const li3 = document.createElement("li")

  li1.textContent = txt;
  li2.textContent = txt;
  li3.textContent = txt;
  

  ul.append(li1,li2,li3);
  document.body.append(ul);
}
task6('petia')


////##0Kxco1edSN
const task7 = (txt,size)=>{
    const elUl = document.createElement("ul");
    for (let i = 0 ; i <= size ; i++) {
        let itemLi = document.createElement("li")
              itemLi.textContent = txt;
        elUl.appendChild(itemLi)
    }
document.body.appendChild(elUl)
}
task6('vova',5);


/////#gEFoxMMO
const task8 = (args)=>{
    const arr =[];

    for (let item of args){
        arr.push(item)
    }

    console.log(arr);
}
task8([1,2,3,true,false,Boolean,null,Number,undefined])


////#bovDJDTIjt
let arrayOFobjects = [{name:'vova',age:23,id:44},{name:'petia',age:44,id:23}]


const task9 = (array)=>{

    
    for (let item of array){
    const card = document.createElement("div");
card.innerHTML =`name:${item.name}  id:${item.id} age:${item.age}`


document.body.append(card);
    }

}
task9(arrayOFobjects)

////#pghbnSB
let nums = [23,44,23,11,15,3,2,6]
const task10 = (array)=>{
    let smallestNumber = array[1];

    for (let item of array){
        if (item < smallestNumber) {
            smallestNumber = item
        }
    }

    console.log(smallestNumber);
}
task10(nums)


///#EKRNVPM
let count = [1,2,3,4,5];
const task11 = (arr) =>{
    let acc = 0;

    for (let item of arr) {
        acc+=item
    }

    console.log(acc);
}

task11(count)



let arrswap = [11,22,33,44];
/////#kpsbSQCt2Lf
const swap = (arr,indx1,indx2)=>{

    let val1 = arr[indx1];
    let val2 = arr[indx2];
      

        arr[indx1] = val2;
        arr[indx2] = val1;


    return arr


}

console.log(swap(arrswap,1,2))