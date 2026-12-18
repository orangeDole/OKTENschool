
/// не знаю чи було б доцільно робити окермі папки  під  кожен окремий файл- тому лишив так -
const block = document.getElementById("cont");
fetch('https://dummyjson.com/recipes')
.then((data)=> data.json())
.then((res)=> {
   for (let item of res.recipes){
console.log(item)
      const card = document.createElement("div");
            card.classList.add("card");
            card.textContent = `Cuisine:${item.cuisine}`;
   
      const span = document.createElement("span");
            span.textContent =`${item.name} calories: ${item.caloriesPerServing}`;
      
      const ul = document.createElement("ul");

            for (let i = 0 ; i < item.ingredients.length ;i++){
                  const li = document.createElement("li");
                        li.textContent = item.ingredients[i];
                        ul.append(li)
            }


            
const spanPrice = document.createElement("span");
      spanPrice.textContent = `Price:   $${item.reviewCount}`;      


const itemPng = document.createElement("img");
      itemPng.classList.add("png");
      itemPng.src = `${item.image}`



card.append(itemPng,span,spanPrice,ul)
block.append(card)
}

})