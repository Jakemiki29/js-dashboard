//COUNTER
let count=0;
const countDisplay=document.getElementById("count");
document.getElementById("plus").addEventListener("click", () => {
    count++;
    countDisplay.textContent=count;
});
document.getElementById("minus").addEventListener("click", () => {
    count--;
    countDisplay.textContent=count;
});