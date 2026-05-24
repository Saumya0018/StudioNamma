let menu=document.querySelector(".menu-p");
let overlay=document.querySelector(".overlay");
let video=document.querySelector(".video-container");
let boxes= document.querySelectorAll(".box");
let first=document.querySelector(".first-hover");
let second=document.querySelector(".second-hover");
let flag=1;
menu.addEventListener("click",()=>{
    if(flag){
        overlay.style.top="0%";
        overlay.style.transform="rotate(5deg)";
        menu.textContent="Close";
        flag=0;
    }else{
        overlay.style.top="-120%";
        overlay.style.transform="rotate(0deg)";
        menu.textContent="Menu";
        flag=1;
    }
})
document.addEventListener("mousemove", (e) => {
    video.style.left = e.clientX + "px";
    video.style.top = e.clientY + "px";
    video.style.transition = "linear 0.3s";
    video.style.transform = "translate(-50%, -50%)";
});

boxes.forEach(e =>{
    const i=e.querySelector("img");
    const vi=e.querySelector("video");
    e.addEventListener("mouseover",()=>{
        i.style.opacity= 0.3;
        e.style.transform= "scale(0.97)";
        vi.style.opacity=1;
        vi.play();
    })
    e.addEventListener("mouseleave",() =>{
        i.style.opacity= 1;
        e.style.transform= "scale(1)";
        vi.style.opacity=0;
        vi.currentTime=0;
    })

})
setTimeout("mouseover", ()=>{
  popup.style.visibility="visible"
}, 5000);
