/////////////////////////////////////////////////////
////////////////////////////// navbar///////////////
let navbar = document.querySelector(".container");
let firstScrollTop = 0;
window.addEventListener("scroll", () => {
    let scrollTop = window.scrollY;
    if (scrollTop > firstScrollTop) {
        navbar.style.top = "-80px";
    } else {
        navbar.style.top = "2%";
    }
    firstScrollTop = scrollTop;
});

let menu = document.querySelector(".menu");
let sideBar = document.querySelector(".side-bar");

menu.addEventListener("click", () => {
    sideBar.classList.toggle('active-bar')
});
//////////////////////////////////////////
//////////////////////////////////////////////
////////////////////about-btn/////////////////

let aboutBtn = document.querySelector('.about-btn');

aboutBtn.addEventListener('click', () => {
    document.querySelector('.upArrow').classList.toggle('hiddenBtn');
    document.querySelector('.downArrow').classList.toggle('hiddenBtn');
    document.querySelectorAll(".card").forEach(card => {
        card.classList.toggle("hide-cards");
    });
    document.querySelector(".summary").classList.toggle("hide-cards");
});
aboutBtn.click();
/////////////////////////////////////////////////////
let items = document.querySelectorAll(`.slider .list .item`);
let switchers = document.querySelectorAll(`.switcher .switcher-option`);

let leftArrow = document.querySelector(`.switcher .switcher-option .switcher-icon .left-arrow`);
let homeIcon = document.querySelector(`.switcher .switcher-option .switcher-icon .home-icon`)
let rightArrow = document.querySelector(`.switcher .switcher-option .switcher-icon .right-arrow`);

let countItem = items.length;
let itemActive = 0;
leftArrow.addEventListener(`click`, () => {
    itemActive = 2; 
    showSlider();
} )
rightArrow.addEventListener(`click`, () => {
    itemActive = 0; 
    showSlider();
} )
homeIcon.addEventListener(`click`, () => {
    itemActive = 1;
    showSlider();
} )
switchers.array.forEach((switcher, index) => {
    switcher.addEventListener(`click`, ()=>{
        itemActive = index
        showSlider
    })
});
function showSlider() {
    let itemActiveOld = document.querySelector(`.slider .list .item.active`);
    itemActiveOld.classList.remove(`active`);
    items[itemActive].classList.add(`active`);
}
/////////////////////////////////////////////////////
// login page
let loginBtn = document.querySelector('.login-btn');
let slider = document.querySelector('slider');
loginBtn.addEventListener('click', () => {
    slider.classList.add('hide');
});
