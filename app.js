let input_box=document.querySelector("#input_box");

//first row//

let clear=document.querySelector("#clear");
let remove=document.querySelector("#remove");
let division=document.querySelector("#division");

//second row//

let seven=document.querySelector("#seven");
let eight=document.querySelector("#eight");
let nine=document.querySelector("#nine");
let multiply=document.querySelector("#multiply");

//third row//

let four=document.querySelector("#four");
let five=document.querySelector("#five");
let six=document.querySelector("#six");
let subtract=document.querySelector("#subtract");

//fourth row//

let one=document.querySelector("#one");
let two=document.querySelector("#two");
let three=document.querySelector("#three");
let addition=document.querySelector("#addition");

//fifth row//

let zero=document.querySelector("#zero");
let two_zeros=document.querySelector("#two_zeros");
let decimal=document.querySelector("#decimal");
let equal_to=document.querySelector("#equal_to");

//first row//

clear.addEventListener("click",function(event){
    input_box.value=null;
});
remove.addEventListener("click", function() {
    input_box.value = input_box.value.replace(/.$/, "");
});
division.addEventListener("click",function(event){
    input_box.value=input_box.value + "/";
});

//second row//

seven.addEventListener("click",function(event){
    input_box.value=input_box.value + 7 ;
});
eight.addEventListener("click",function(event){
    input_box.value=input_box.value + 8;
});
nine.addEventListener("click",function(event){
    input_box.value=input_box.value + 9;
});
multiply.addEventListener("click",function(event){
    input_box.value=input_box.value + "*";
});

//third row//

four.addEventListener("click",function(event){
    input_box.value=input_box.value + 4 ;
});
five.addEventListener("click",function(event){
    input_box.value=input_box.value + 5;
});
six.addEventListener("click",function(event){
    input_box.value=input_box.value + 6;
});
subtract.addEventListener("click",function(event){
    input_box.value=input_box.value + "-";
});

//fourth row//

one.addEventListener("click",function(event){
    input_box.value=input_box.value + 1 ;
});
two.addEventListener("click",function(event){
    input_box.value=input_box.value + 2;
});
three.addEventListener("click",function(event){
    input_box.value=input_box.value + 3;
});
addition.addEventListener("click",function(event){
    input_box.value=input_box.value + "+";
});

//fifth row//

zero.addEventListener("click",function(event){
    input_box.value=input_box.value + 0 ;
});
two_zeros.addEventListener("click",function(event){
    input_box.value=input_box.value + 0 + 0;
});
decimal.addEventListener("click",function(event){
    input_box.value=input_box.value + ".";
});
equal_to.addEventListener("click",function(event){
    input_box.value=eval(input_box.value);
});