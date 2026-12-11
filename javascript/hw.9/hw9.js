
let coursesArray = [
    {
        title: 'JavaScript Complex',
        monthDuration: 5,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'node.js']
    },
    {
        title: 'Java Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'git',
            'java core',
            'java advanced']
    },
    {
        title: 'Python Complex',
        monthDuration: 6,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'angular',
            'aws',
            'docker',
            'python core',
            'python advanced']
    },
    {
        title: 'QA Complex',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'git', 'QA/QC']
    },
    {
        title: 'FullStack',
        monthDuration: 7,
        hourDuration: 909,
        modules: ['html',
            'css',
            'js',
            'mysql',
            'mongodb',
            'react',
            'angular',
            'aws',
            'docker',
            'git',
            'node.js',
            'python',
            'java']
    },
    {
        title: 'Frontend',
        monthDuration: 4,
        hourDuration: 909,
        modules: ['html', 'css', 'js', 'mysql', 'mongodb', 'react', 'angular', 'aws', 'docker', 'git', 'sass']
    }
];

for (let item in coursesArray){

    console.log(coursesArray[item])

    const block = document.createElement("div");
    block.classList.add("cont");//styles done

    const title = document.createElement("h1");
    title.textContent = coursesArray[item].title;

    const innerBlock = document.createElement("div");
    innerBlock.classList.add("innerBlock");//style done 

    const child_inner_block_Month = document.createElement("div");
    const child_inner_block_Hour  = document.createElement("div");

    child_inner_block_Month.classList.add("month");//+
    child_inner_block_Hour.classList.add("hour");//+


    child_inner_block_Hour.innerHTML  = `HourDuration:${coursesArray[item].hourDuration}`//+
    child_inner_block_Month.innerHTML = `MonthDuration:${coursesArray[item].monthDuration}`//+


    const modules = document.createElement("div");
    modules.classList.add("modules");//+

    const   ul   = document.createElement("ul");//+
            ul.classList.add('ul');//+
  
if (coursesArray[item].modules){
    for (let i = 0 ; i < coursesArray[item].modules.length;i++){
        const li = document.createElement("li");
        
        li.textContent = coursesArray[item].modules[i];
       ul.append(li)
    }
}

   
    modules.appendChild(ul);
    innerBlock.append(child_inner_block_Month,child_inner_block_Hour);

    block.append(title,innerBlock,modules);
    

    document.body.appendChild(block)

}
