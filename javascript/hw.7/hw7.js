let x = [22,23,34,45,56,67,78,89,90,109];



Array.prototype.myFilter = function(callback){
let arr =[];

for (let i = 0 ; i < this.length;i++){
    let item = this[i];

    let item_result = callback(item);/// = ((el)=> el)

    if (item_result === true){
        arr.push(item)
    }

}
return arr;
}

console.log(x.filter((el)=> el > 50))
console.log(x.myFilter((el)=> el > 50))


Array.prototype.myForEach = function(callback){
    for (let i = 0 ; i < this.length;i++) {

console.log(callback(this[i]))

    }
}


x.myForEach((el)=> el)