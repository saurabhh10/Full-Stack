//FOR LOOP

console.log("UPSC CSE")

for(let i=1; i<=5; i++)
{
    console.log("UPSC CSE")

}
    console.log("loop ended"); 

    
    let sum=0;
    for(let i=1; i<=5; i++)
    {
     sum=sum+i;
    }
     console.log(sum)



 // INFINTE LOOP


 //WHile LOOP


let z=0;
 while(z<10)
{
    console.log("UPSC CSE")
  z++;
}

//DO_WHILE 

let y=20;
do
{   
    console.log("UPSC CSE IAS")
  z++;
} while(y<10)
 

    ///for-of-loop

    let str ="ApnaCollege";

    for(let i of str){
        console.log(i);
    }


        ///for-in-loop



        let student = {
            name :"saurabh",
            age:20,
            cgpa:8,
            isPass:true,
        };

        for(let key in student)
            {
             console.log("key" , key, "vaue=",student[key]);
          }


          ///PRACTICE QUESTION 

          // PRINT 0 TO  100 all even


          for(i=0;i<=100;i++){
            
            if(i==0){
                i++
            }

            else if(i%2==0){
                console.log(i)
            }

          }



          // queston no 2  

        //   let gamenum=10;

        //   let usernum=prompt("Enter a number")

        //   while(gamenum != usernum){
        //     usernum=prompt("you have enter wrong number . guess again :")
        //   }

        //   console.log("Correct Number");




        ////STRING

              let str1= "Apna College"; 
              let str2= 'A pna College'; 
              console.log(str1.length);
              console.log(str1[5]);


             
              ////  templete Litrerals

              let specialString = `this is a templete litreral`;
               console.log(specialString);


               let obj ={
                item : "pen",
                price : "10",
              
               };

               console.log("The price of ", obj.item, " is ", obj.price,"rupees ");
               console.log(`The cost of the ${obj.item} is ${obj.price} rupees`)

               console.log("UPSC \n cse")   // \n \t


               /// STRING METHODS  

             

               let saurabh ="cse student";
               console.log(saurabh.toUpperCase())   // upper lower case

               let saurabh1 ="      cse student      ";
                console.log(saurabh1.trim());    //trim


                //slice 


                let slide = "abcd1234";

                console.log(slide.slice(0,4))


                // concatination

                let aa = "UPSE";
                let bb ="CSE";

                console.log(aa+bb)



                /// relace

                console.log(aa.replace("U","B")) // replaceALL se sari matching value


                /// char AT

                console.log(aa.charAt(0))


/// PRACTICE question

     let NAMEUSER = prompt("ENTER YOUR FULL NAME");
     let NAMEUSERV = `"@ ${NAMEUSER} ${NAMEUSER.length}`;


     console.log(NAMEUSERV.replaceAll(" ",""));
















