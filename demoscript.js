function addparagraph() {
    const para = document.createElement("p");
    para.innerText = "This is new paragraph";
    para.style.color = "red";
    const el = document.getElementById("para");
    el.appendChild(para);
}
function removepara() {
    const el = document.querySelector("p");
    const parent = document.getElementById("para")
    parent.removeChild(el);
}
function removeallpara() {
    const el = document.querySelectorAll("p");
    const parent = document.getElementById("para")
    parent.remove(el);
}