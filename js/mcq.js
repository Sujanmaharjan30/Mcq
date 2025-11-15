// import { mcq } from "./question.js";

// //getElementbyid
// const choose = document.getElementById("multiple");
// const questions = document.getElementById("question");
// const option1 = document.getElementById("options");
// const next = document.getElementById("nextbtn");
// const again = document.getElementById("trybtn");
// const score = document.getElementById("scores");
// const restart = document.getElementById("restartbtn");
// const back = document.getElementById("backbtn");

// // keep track of current question index and category
// let currentCategory = choose.value;
// let currentIndex = 0;
// let max = 10;
// let scores = 0;
// let randomQuestion = [];
// let userAnswers = []; // store user answers per question

// //random
// function random(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [array[i], array[j]] = [array[j], array[i]];
//   }
//   return array;
// }

// // function to display question and options
// function displayQuestion(category, index) {
//   const selectedQuestions = randomQuestion;

//   if (selectedQuestions && selectedQuestions.length > 0) {
//     const q = selectedQuestions[index];
//     questions.textContent = q.question;
//     option1.innerHTML = "";

//     q.options.forEach((opt) => {
//       const btn = document.createElement("button");
//       btn.textContent = opt;
//       btn.classList.add("option-btn");
//     //    btn.onclick = () => checkAnswer(opt); 
//       option1.appendChild(btn);

//       // restore previous selection if exists
//       if (userAnswers[currentIndex] === opt) {
//         btn.disabled = true;
//       }

//       btn.addEventListener("click", () => {
//         userAnswers[currentIndex] = opt; // save selection

//         if (opt === q.answer) {
//           alert("your answer is correct");
//           // increment score only if first time answering this question
//           if (!q.answered) {
//             scores++;
//             q.answered = true;
//           }
//           score.textContent = scores;
//           again.style.display = "none";
//           next.style.display = "inline-block";
//         } else {
//           alert("wrong answer");
//           again.style.display = "inline-block";
//           next.style.display = "none";
//         }

//         Array.from(option1.children).forEach((b) => (b.disabled = true));

//         // show back if not first question
//         back.style.display = currentIndex > 0 ? "inline-block" : "none";
//       });
//     });

//     // show/hide back button
//     back.style.display = currentIndex > 0 ? "inline-block" : "none";
//   }
// }

// // choose category from dropdown
// choose.addEventListener("change", function () {
//   currentCategory = this.value;
//   currentIndex = 0;
//   scores = 0;
//   score.textContent = scores;
//   userAnswers = [];
//   randomQuestion = random(mcq[currentCategory]).slice(0, max);
//   displayQuestion(currentCategory, currentIndex);
// });

// // next button
// next.addEventListener("click", function () {
//   if (currentIndex < max - 1 && currentIndex < randomQuestion.length - 1) {
//     currentIndex++;
//     displayQuestion(currentCategory, currentIndex);
//     again.style.display = "none";
//     next.style.display = "inline-block";
//     back.style.display = currentIndex > 0 ? "inline-block" : "none";
//   } else {
//     questions.textContent = `Congratulations! You finished the quiz. 
//         Your final score is ${scores}/${max}`;
//     option1.innerHTML = "";
//     next.style.display = "none";
//     again.style.display = "none";
//     back.style.display = "none";
//     restart.style.display = "inline-block";
//   }
// });

// // try again button
// again.addEventListener("click", function () {
//   displayQuestion(currentCategory, currentIndex);
// });

// // back button
// back.addEventListener("click", () => {
//   if (currentIndex > 0) {
//     currentIndex--;
//     displayQuestion(currentCategory, currentIndex);
//     next.style.display = "inline-block";
//     again.style.display = "none";
//     back.style.display = currentIndex > 0 ? "inline-block" : "none";
//   }
// });

// // restart button
// restart.addEventListener("click", () => {
//   scores = 0;
//   score.textContent = scores;
//   currentIndex = 0;
//   userAnswers = [];
//   randomQuestion = random(mcq[currentCategory]).slice(0, max);
//   displayQuestion(currentCategory, currentIndex);
//   restart.style.display = "none";
//   next.style.display = "none";
//   again.style.display = "none";
//   back.style.display = "none";
// });

// // initialize first load
// randomQuestion = random(mcq[currentCategory]).slice(0, max);
// displayQuestion(currentCategory, currentIndex);

// // hide buttons initially
// next.style.display = "none";
// again.style.display = "none";
// restart.style.display = "none";
// back.style.display = "none";

// let a=["sujan"];
// let b=["maharjan"];
// let personname=["sujan","rajesh","atit","ujjwal"];

// // let fullname=a+" "+b;
// // console.log("fullname",fullname);
// let fullname=a.concat(" ",b);
// console.log(fullname.join(""));
// let sort=personname.sort();
// let spliced=personname.splice(0,1,"shyam");
// console.log("after the sliced=",personname);
// personname.unshift("manu");
// personname.push("sunil");
// console.log("added name: ",personname.join(","));
// console.log("Personname:",personname.sort().join(","));
// console.log(personname.join(","));

// const numbers = [5, 12, 8, 20, 18,3];

// let max = numbers[0]; 
// let secondmax=-Infinity;                // start with the first element

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {           // compare each element with current max
//         secondmax=max;
//     max=numbers[i];             // update if we find a bigger one
//     }
//     else if(numbers[i]>secondmax && numbers[i]<max){
//         secondmax=numbers[i];
//     }
// }

// console.log("Greatest number:", secondmax);

//secondgreatest
// const numbers = [5,4, 12, 8, 20, 3];

// let max = numbers[0]; 
// let secondmax=Infinity;                // start with the first element

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] < max) {           // compare each element with current max
//         secondmax=max;
//     max=numbers[i];             // update if we find a bigger one
//     }
//     else if(numbers[i]>secondmax && numbers[i]>max){
//         secondmax=numbers[i];
//     }
// }

// console.log("Greatest number:", secondmax);

// function isPrime(num) {
//   if (num <= 1) 
//     return false;           // 0, 1, negatives are not prime

//   for (let i = 2; i < num; i++) {       // check from 2 up to num-1
//     if (num % i === 0) {                // if divisible by any i
//       console.log(" no a prime number");   
//     }
//   }
//   console.log("it is a prime number");                          // no divisors found → prime
// }
// console.log(isPrime(7));
// console.log(isPrime(5));

// async function localproduct() {
//   try {
//     let x = await fetch("https://dummyjson.com/products");
//     let data = await x.json();
//     console.log(data);    
//     return data;             
//   } catch (err) {
//     console.error("Error:", err);
//   }
// }

// localproduct();

// function add(a,b,callback){
//    let sum=a+b;
//    callback(sum);
// }
// add(5,8,function(result){
//     console.log("the sum is :", result);
// })

// let p1=new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         resolve("Congratulation its 2 second");
//     }, 2000);
// })
// let p2= new Promise((resolve,reject)=>{
//     setTimeout(() => {
//         reject("Its been rejected in 1 second");
//     }, 1000);
// })
// let p3=Promise.reject([p1,p2])
// .then(result=>{
//     console.log("All fulfilled:",result);
// })
// .catch(err=>{
//     console.log("At least one promise is rejected:",err);
// })