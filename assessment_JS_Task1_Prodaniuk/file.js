const form              = document.getElementById("inputValue")///key value (INPUT);
const contForm          = document.getElementById("contForm");/// MAIN container 
let elementsContainer   = document.getElementById("elementsContainer") /// container for div elements  (html element )

const sortByNames       = document.getElementById("sortByNames");//// btn sorts by names ;ASCI;CODE
const btnValidate       = document.getElementById("btnAdd");
const btnSortByValues   = document.getElementById("sortByValues");////btn sorts by values
const removeBtn         = document.getElementById("removeBtn"); /// removing btn ;

const card_not_valid    = document.getElementById("card_not_valid")////validation div card;



let inpValue;/// input RAW VALUE(string) ;   Current => 'john=23';

let users =[];//collection of users for sorting / output ; etc;

let userINFO;/// name=value;
let   input;////checkBox;


btnValidate.addEventListener("click",function(e){   ///BTN ADDs ITEMs
e.preventDefault();
inpValue = form.value;///// vova=23;
let equal;   ///split point - to separate key / value; to take str before = and after  ;


equal = inpValue.indexOf("=");

let   name      = inpValue.split('').slice(0,equal).join(''); /// separating string of input into two elements
let   userValue = inpValue.split('').slice(equal +1).join('');/// 


 



if(name.length <= 1 || userValue < 1  || userValue > 1000) {////*0
    console.log('check your credentials')

       card_not_valid.style.display = 'block';
   card_not_valid.textContent ='Name should contain  more than 1 Char.  Example: petia=23'
   setTimeout(()=>{

    card_not_valid.style.display='none'
   },2500)

} else{
    ////test for name ;
    const nameRegEx = /^[^0+/+\s+/\\\]\[123456789!@#$%^&*`;'.,\|+\/()_\/=+\{/\}]*$/.test(name);
    const ageRegEx  = /^[^\s+A-Z/\\[\\!\]\/@#$%^&*()_\/=+.,'";\|+\/\+{/\}/]*$/i.test(userValue);



if (nameRegEx === true && ageRegEx === true ){ 

         let  userInputInfo = {name,userValue};////FINAL USER;{}

           users.push(userInputInfo);

           userINFO = document.createElement("div");  /// TEXT CONTENT =  NAME(KEY) : (VALUE)AGE 

          input = document.createElement("input");
          input.setAttribute("type","checkbox")

    for (let  i = 0  ; i <users.length;i++){ 

              input.setAttribute("id",users[i].userValue);

              userINFO.textContent = `${users[i].name} : ${users[i].userValue}`;
              userINFO.append(input)
             
            }
            elementsContainer.append(userINFO)

}

else{console.log("wrong type")
   card_not_valid.style.display = 'block';
   card_not_valid.textContent ='Please provide correct Input.  Example: petia=23'
   setTimeout(()=>{

    card_not_valid.style.display='none'
   },2500)
    
}///// DIV CARD - TYPE OF INPUT

}

form.value = ''/// input txt  cleaner;


})






  btnSortByValues.addEventListener("click",(e)=>{///btn sorts by Values (users[] = {userValues:1,2,3,...})
  e.preventDefault();
  users.sort((a,b)=> a.userValue - b.userValue);
  render();})




sortByNames.addEventListener("click",(e)=>{///sort by ASCII
e.preventDefault();

users.sort((a,b)=> String(a.name).localeCompare(String(b.name)))

render();
})


function render (){
const elementsDiv = elementsContainer.querySelectorAll("div");
const elementsInp = elementsContainer.querySelectorAll("input");
if (elementsDiv.length  === 0 ){////DIV CARD 


       card_not_valid.style.display ='block'
       card_not_valid.textContent = 'Your list of elements is empty.';

setTimeout(()=>{
card_not_valid.style.display ='none';
},2500)

}

const newUsers = users.map((userElement)=>{
return userElement = {name:userElement.name,  userValue:userElement.userValue}
})


for (let i = 0 ; i < elementsDiv.length;i++){
    elementsDiv[i].textContent = `${newUsers[i].name}:${newUsers[i].userValue}`;
    elementsDiv[i].append(elementsInp[i]);
}
}




removeBtn.addEventListener("click",((e)=>{

    let sliced = [];/// adds - NOT CHECKED[INPUT] ELEMENTS 
    e.preventDefault();

    const elements = elementsContainer.querySelectorAll("input")
    const divs     = elementsContainer.querySelectorAll("div");
for (let i = 0 ; i<elements.length;i++){////// elements length == array of inputs 

    if (elements[i].checked){////INPUT ELEMENT
        divs[i].remove()////DIV ELEMENT( <div> TXT <input> </DIV> )

    } else{
sliced.push(users[i])
 }

}

users = sliced;////global variable (USERS);



render();///FUNCTION rePaints/Creates - all elements 
}))