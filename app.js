//DOM - DOCUMENT OBJECT MODEL

// Htnl teglari yordamida
const title_with_HTML_tag = document.getElementsByTagName('h2')
// console.log(title_with_HTML_tag);

// class yordamida ulanish
const title_with_class = document.getElementsByClassName('title')
// console.log(title_with_class)

//ID yordamida ulanish
const title_with_ID = document.getElementById('myTitle')
// console.log(title_with_ID)


// querySelector = querySelectorAll

const titles = document.querySelectorAll(".title")
// console.log(titles);


//JS da HTML elementlerini yasash 
// creatElement = html elementlarini yasab berish 
const text = document.createElement('p')
text.textContent='lorebjxchbfjsdzfhisahdf;oihwso'
// textContent =HTML elementlarini ichiga text qo'shish

const card = document.querySelector('.card')
card.appendChild(text)
//appendChild - HTML elementlarini ichiga boshqa bir HTML elementlarini joylaydi 

// style yozish
text.style.color="red";
text.style.fontFamily ="system-ui"
text.style.textAlign ="center"
