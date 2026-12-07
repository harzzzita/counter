let count = 0;
let counter = document.querySelector("#count");

let inc = document.querySelector("#button1") ;
let res = document.querySelector("#button2") ;
let dec = document.querySelector("#button3") ;



inc.addEventListener("click" , () => {
count++;
counter.textContent = count ;
changeColor() ;
}) ;

dec.addEventListener("click" , () => {
count-- ;
 counter.textContent = count ;
 changeColor() ;

}) ;

res.addEventListener("click" , () =>{
    count = 0;
    counter.textContent = count ;
    changeColor() ;
});
function changeColor() {
    if(count  < 0){
        counter.classList.add("btn2");
       counter.classList.remove("btn1");
    } else if(count > 0){
        counter.classList.add("btn1");
       counter.classList.remove("btn2");
    } else{
        counter.classList.remove("btn1") ;
        counter.classList.remove("btn2") ;
        count.style.color = "black" ;
    }
}
