// console.log(`hello`);
// console.log(`I like pizza`)
// window.alert(`press Ok if you're not gay`)
// window.alert(`press Ok if you're not gay`)
// This is a comment
// document.getElementById("myH1").textContent = `Hello`;
// document.getElementById("myP1").textContent = `My name is Sridhar and i'm Gay`;
// let x = 123;
// let f = "Santhosh";

// console.log(x);
// console.log(`You are ${x} years old`)
// console.log(typeof f)
// console.log(`Your name is ${f}`)

// let online = true;
// console.log(typeof online)
// console.log(`Bro is online:${online}`)

// let full = "Santhosh";
// let age = 24;
// let student = true

// document.getElementById("myP1").textContent = `Your name is ${full}`;
// document.getElementById("myP2").textContent = `Your age is ${age}`;
// document.getElementById("myP3").textContent = `You are a Student: ${student}`;
// let student = 70;
// student%=30
// console.log(student)


// let result = 2 + 2 * 3 + 4 ** 2;
// console.log(result)



// let username = window.prompt("What's your Username?");

// console.log(username);

// let username;
// document.getElementById("mylabel").textContent = "Dwag Name?:"


// document.getElementById("mysubmit").onclick = function(){
//     username = document.getElementById("my").value;
//     document.getElementById("myh1").textContent = `Hello ${username} Gandu`
//     console.log(`${username} is Gauyest Person in the earth`)
    
// }

// let age = window.prompt("How old are you?");
// age = Number(age);
// age+=1;
// console.log(age)


// const pi = 3.14159;
// let radius;
// let circumference;


// document.getElementById("mybutton").onclick = function(){
//     radius = document.getElementById("myinput").value
//     radius = Number(radius)
//     circumference = 2 * pi * radius;
//     document.getElementById("myh3").textContent = circumference + "cm"

// }


const button1 = document.getElementById("button1");
const reset = document.getElementById("button2");
const increase = document.getElementById("button3");
let count = document.getElementById("count");


let count1 =0;

increase.onclick = function(){
    count1++
    count.textContent = count1

}
button1.onclick = function(){
    count1--;
    count.textContent = count1;
    
}


reset.onclick = function(){
    count1=0;
    count.textContent = count1
}
