
// //Single line anonymous function
// int show =

// var xy=10; // can be reassigned and redeclared
// console.log("Test",xy);
// let a=30; //can be reassigned but not redeclared
// console.log(a)
// const pi=3.14 //cannot be reassigned or redeclared
// console.log(pi)
// //sloopy mode & block scope let
// //main topic - let, var, const

// let x=12;
// {
//   let x=13;
// }
// console.log(x);

// const arr = [10,20,30];
// arr.push(40);
// arr[4] = 50;
// console.log(arr)
// //we cannot change the array like - 
// //arr = [30,40] --> TypeError: Assignment to constant variable.
// //but we can manipulate the array because??? reference something ***********


// //IITS???

// // (function tAbhi(){
// //   console.log("IITS");
// // })();

// //Anonymous function
// let show1 = function(){
//   console.log("Anonymous Function");
// }

// console.log(show1);

// let show1 = function(){
//     console.log("Anonymous function");
// }
// let show2 = function(){
// let add(a,b)=>a+b
// }


// //creating subject in java script
// class Student{
//     constructor(name,marks){
//         this.name = name;
//         this.marks = marks;
//     }
// }
// const s1 = new Student ("Aakash",70);
// console.log(s1);
// const s2 = new Student ("Ajay", 45);
// const s3 = new Student ("Aradhya",80);
// const s4 = new Student ("Disha", 75);
// const s5 = new Student ("Avni",77);
 


// //write programme in js to find odd even
// let num = 7;

// if (num % 2 === 0) {
//     console.log(num + " is Even");
// } else {
//     console.log(num + " is Odd");
// }






// //WAP IN JS TO FIND ODD AND EVEN
// let num = 20;
// if (num % 2 === 0) {
//     console.log(num + " is Even");
// }
// else {
//     console.log(num+ " is odd");
// }



// //WAP to find the greater number between two  numbers

// let a = 10;
// let b = 65;
// if (a > b){
//     console.log(a+ " is greater");
// }
// elseif (b > a) {
//     console.log (b+ "b is greater");
// }
// else {
//     console.log ("both are equal");
// }

// //WAP for simple calculator
// let a = 10;
// let b = 50;
// let opetrator = "+"

// switch (operator){
//     case "+":
//         console.log("Result=" ,a+b);
//         break;
//     case "-":
//         console
// }


// const user = {
//     name : "Aeishhika",
//     age : 19,
//     welcome:function(){
//         console.log('${this.name}, welcome to E56'
//         )
//     }
// }


// // const user = {
// //     name :""
// // }

// function outer(){
//     let x = 10;
//     function inner(){
//         console.log("inner ",x);
//     }
//     inner();
// }
// outer();


// let a = 5;
// function outer(){
//     let b = 6;
//     function inner(){
//         let c =15;
//         console.log(a,b,c);//a=global;b=lexical;c=
//     }
//     inner();
// }
// outer();

// //lexical'this' apne function ke saath hi chalta hai
// let abc = {
//     name : "Avni",
//     outer= function(){
//         console.log("Here in log",this.name)

//     }
// }

// let abc = {
//     name: "Anjali",
//     outer= function()
//     {
//         console.log("Here in log", this.name),
//         inner()=>
//         {
//             console.log("in inner",this.name)
//         }
//         inner();
//     }
// }
// abc.outer()


// let numbers = [10,20,30];
// let [a,b,c]  = numbers





// //Array destructing

// let number  = [10, 20, 30];

// let [a, b, c] = numbers;
// console.log("a= " , a);
// console.log(b);
// console.log(c);



// const arr2 = [10,20,30];
// const [a1,b1,c1,d1] = arr2
// const [x1,...y1] = arr2

// console.log(a1,b1,c1,d1,y1)


// //object destructuring

// let wtObj = {
//     name : "Aeishhika",
//     age : 19,
//     key :"XYZ"
// }

// let duplicate = {...wtObj,key:"value"}; //default values
// duplicate["Add"] = "GZB"

// console.log(wtObj)
// console.log(duplicate)



// let myObj = {
//     name : "Aeishhika",
//     age : 19,
//     key :"XYZ"
// }
// myObj.name= "Aditi";
// let {name,age:CurrentAge} = myObj
// console.log(name)
// console.log(CurrentAge)

// // let employee = {
// //     name : "Aeishhika",
// //     department : "CS",
// //     salary : 30000,
// //     designation : "proffessor",
// // }
// // let duplicate = {...employee,}


// function show ({name,age}) //directly getting variable names from object passing
// {
//     console.log(name,age)
//     console.log('My name ID $(name) and age is $(age)'); //template literals
//     console.log( 'My name ID 
//         $(name)
//         and age is $(age)');

// }
// show(myObj)


//REST AND SPREAD

//Asynchronus
//function call in async
// console.log("1. Start");
// setTimeout(() => {
//     console.log("2. Cake is ready")
// },2000)
// console.log("3. I am working on laptop");




//promise
function bakeCake(myCallBack){
    console.log("1. Cake is in oven");
setTimeout(() => {
    console.log("2. Cake is baked")
    myCallBack();
},2000)
}
bakeCake( () => {
    console.log("3. now i can eat the cake");

})

//use of promise using then and catch
function bakeCake(){
    return new Promise(myR1, myR2) =>{
    console.log("1. Baking Cake");
setTimeout(() => {
    let flag = true; //try this by changing values
    if (flag)
        myR1("2. Cake is baked");
    else
        myR2("2. Cake is burnt");
    },2000)
})
}
bakeCake().then((msg)=> {
    console.log(msg);
    console.log("3. lets eat cake");
}) catch(msg)=> {
    console.log(msg);
    console.log("3.eat pizza");
}


