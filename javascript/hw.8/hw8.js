const company = {
  name: "TechCorp",         

  department: { 
    role: "Development",           
    team: {
      lead: "Olena",              
      project: {
        title: "AI Assistant",      
        deadline: "2025-03-01",

        undef:undefined,
        nul_l:null,

        sayhello(arg){
            console.log(`hello ${arg}`);
        },
    
      }
    }
  }
};
////////////////////////////////////////////// 



let user = [];

// debugger;
 function deepCopy (arg){

for (let item in arg ) {

if ( typeof arg[item] === 'object'  ) {
        deepCopy(arg[item])

    } else{
        
        if (arg[item] === null || arg[item] === undefined || arg[item] === NaN) {
                arg[item] = 1;
                 /// поки що не знаю що з цим зробити 
      }  else {
         user.push({[item]:arg[item]}) 
       };

    }

}
return  Object.assign({},...user);
 }
 let res = deepCopy(company);
 res.name     = 'vova';
 company.name = 'petia';
 
 res.sayhello(res.name)

 

 console.log(`my object`,res);
 console.log(`other` ,company);

 

// Подумати і реалізувати логіку,
//  в якій кінцевий об'єкт буде мати функції, 
// які в нього були до цього моменту.

///  Y властивість sayHello у обєкті res = записано те саме посилання  на функцію що і в Company
// вони двоє посилаються  на один і той самий  обєкт функціі - а this визначається  в момент виклику

 










 
//  ///  старі варіанти 

//     let usr = new Map()
// //  let deepcopy2 = structuredClone(company); /// v1 не працює з functions

// function deepCopy(objArg){/// v2

//     for (let item in objArg) {
//         if (typeof objArg[item] !== 'object' && objArg[item] !== undefined && objArg[item] !== NaN){

//             usr.set(item,objArg[item])   

//         } else{
//             deepCopy(objArg[item])
//         }
//     }

// }

// deepCopy(company)

// company.department.team.project.sayhello.bind(usr)

// usr.sayhello("vova")



//////////////////////////////////////////////


















////// пробував цикли  -  імітація псведо рекурсіі

// for (let item in company) {
//     console.log(`${item}`)

// if (typeof company[item] === 'object'){


//     for (let item2 in company[item]){
//                     console.log(`for 2 : ${item2}`)
         

//                     if (typeof company[item][item2] === 'object'){

//                         for (let item3 in company[item][item2]){
//                                console.log(item3)
//                       if (typeof company[item][item2][item3] === 'object') {

//                             for (let item4 in company[item][item2][item3]){
//                                 console.log(item4)
//                               }
//                              }
//                             }
//                           }
//                         }
//                       }
//                     }

 

