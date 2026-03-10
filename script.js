let score = 0;

const clickSound = new Audio("click.mp3");

function addPoint(){
score += 10;

const scoreElement = document.getElementById("score");
if(scoreElement){
scoreElement.innerText = score;
}

clickSound.play();
}


// تظهر العناصر بحركة عند فتح الصفحة
window.onload = function(){

const elements = document.querySelectorAll(".fade");

elements.forEach(el=>{
el.style.opacity = 1;
el.style.transform = "translateY(0)";
});

}


// تكبير الصور عند الضغط
const images = document.querySelectorAll("img");

images.forEach(img=>{

img.addEventListener("click",()=>{

clickSound.play();

img.style.transform="scale(1.3)";

setTimeout(()=>{
img.style.transform="scale(1)";
},300);

});

});


// حركة عند النزول بالصفحة
window.addEventListener("scroll",()=>{

const elements = document.querySelectorAll(".fade");

elements.forEach(el=>{

const position = el.getBoundingClientRect().top;

if(position < window.innerHeight){
el.style.opacity = 1;
el.style.transform = "translateY(0)";
}

});

});


// تبديل صورة الكلب
function changeBathDog(){

const img = document.getElementById("bathDog");

if(!img) return;

if(img.src.includes("dog4")){
img.src = "./images/dog7.jpg";
}else{
img.src = "./images/dog4.jpg";
}

}


// معالجة نموذج الحجز
const form = document.querySelector(".booking-form");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault(); // يمنع إعادة إرسال الصفحة

alert("Booking Successful 🐶✅");

form.reset();

});

}