const body = document.querySelector("body");

body.addEventListener("mousemove", (event)=>{


    const x = event.offsetX;
    const y = event.offsetY;
    const span = document.createElement("span")
    span.style.left = x + "px";
    span.style.top = y + "px";
    body.appendChild(span);
})

const button = document.querySelector("button");
function reloadPage() {
  location.reload();
}

button.addEventListener("click", reloadPage); 


