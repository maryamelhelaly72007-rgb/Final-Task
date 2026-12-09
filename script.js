const welcomeBtn =document.getElementById("welcomeBtn")
const welcomeMsg =document.getElementById("welcomeMsg")
welcomeBtn.addEventListener("click", function(){
    welcomeMsg.textContent="(2501769)اهلا بك في صفحة بحث التخزين السحابي -اعداد الطالبة :مريم طارق محمد محمد الهلالي ";
});
const bgBtn =document.getElementById("bgBtn");
bgBtn.addEventListener("click",function(){
    document.body.classList.toggle("soft-mint-bg");
});
window.addEventListener("DOMContentLoaded",function(){
    alert("اهلا بك في صفحة بحث التخزين السحابي");
});