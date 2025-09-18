const toggleBtn = document.querySelector(".toggle-btn");
const toggleCircle = document.querySelector(".toggle-circle");
const monthlyPrice = document.querySelectorAll(".monthly-price");
const yearlyPrice = document.querySelectorAll(".yearly-price");


toggleBtn.addEventListener("click",() => {

    toggleCircle.classList.toggle("add-annually");

    monthlyPrice.forEach(mPrice => mPrice.classList.toggle("anuuall"));
    yearlyPrice.forEach(yPrice => yPrice.classList.toggle("anuually-price"));

})