// // 1.  Basic Callback Execution


// function processNumber(callback){
  
// //   callback(10);
// // }
// // function print(n){
// // console.log(n*2);
    
// // }
// // processNumber(print);



// 2. Callback with Array Iteration

// // function forEachElement(array, callback) {
// //   for (let i = 0; i < array.length; i++) {
// //     callback(array[i]);
// //   }
// // }
// // var numbers = [1, 2, 3, 4];
// // function print(element) {
// //   console.log(element);
// // }

// // forEachElement(numbers, print);

// 3. Simple Delayed Callback


// // function sayHello(name, callback) {
// //   function delayedGreeting() {
// //     var message = "Hello, " + name + "!";
// //     callback(message);
// //   }

// //   setTimeout(delayedGreeting, 1000);
// // }
// // function printMessage(message) {
// //   console.log(message);
// // }
// // sayHello("prasanna", printMessage);

// 4.   Callback on Condition


// // function checkEven(number, callback1, callback2){
// //     if(number%2==0){
// //         callback1(number);
// //     }
// //     else{
// //         callback2(number);
// //     }
// // }
// // function print(number){
// //     console.log("Even");
  
// // }
// // function print1(number){
// //     console.log("Odd");
// // }
// // checkEven(15, print, print1);

// 5.    Sequential Callbacks


 var result=0;
function performTask(number, callback1 , callback2){
     callback1(number);
    callback2(result);
    
 }
 function print1(number){
      result = number+5;
     console.log(result);
   
 }
 function print2(result){
     result = result*2;
     console.log(result);

 }
 performTask(4, print1, print2);









