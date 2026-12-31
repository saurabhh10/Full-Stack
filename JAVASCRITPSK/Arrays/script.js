let marks ={          //obj  
    stu1:89,
    stu2:54,
};


let Marks =[98,76,96,63,34];
console.log(Marks);

let heros =["pankaj tripathi","ajay ", "sunil","saurabh","gautam","ritanshu" ]
console.log(heros);

console.log(typeof heros);

console.log(heros[0]);
console.log(Marks[4]);

Marks[3]=55;
console.log(Marks);

//LOOPING OVER AN ARRAY

for(let ind =0 ; ind<heros.length; ind++)
{
    console.log(heros[ind]);
}

//FOr of 

for( let hero of heros){
    console.log(hero);
}

//

let cities = ["delhi", "bhopal","chapra","siwan", "indore"]

for( let city of cities){
    console.log(city.toUpperCase());
}
// question
//find Avg marks

let STUMARKS = [85,97,44,37,76,60];
let total=0;

for(let i=0; i<STUMARKS.length;i++)
{
    total=total+STUMARKS[i];

}
console.log("AVRAGE MARKS =",total/(STUMARKS.length));


/// QUE

 let price =[250,645,300,900,50];
   
 for(let i=0; i<price.length; i++)

    {
         price[i]=price[i]*(9/10);
    }
 console.log(price);




 //Arrays method


 let frute = ["APPLE", "BANANA", "GRAPES", "GAWVA","LITCHI"];
 console.log(frute);

  frute.push("sugarcane","burger")
  console.log(frute);


    frute.pop();
    console.log(frute);
    console.log(frute.toString());

        console.log(frute.concat(Marks));


  console.log(frute.slice(1,4));
    console.log(frute.splice(1,4));


    //ADD
    //DELETE
    //REplace

    /// SPlice





