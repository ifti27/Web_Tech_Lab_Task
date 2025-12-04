const story=document.getElementById("story");
const color=document.getElementById("color");
const zoom=document.getElementById("zoom");
const center=document.getElementById("center");
const reset=document.getElementById("reset");

let dflt={
    bg:getComputedStyle(story).backgroundColor,
    al:getComputedStyle(story).textAlign,
    font:getComputedStyle(story).fontSize
}

function change()
{
    story.style.backgroundColor="azure";
}
function size()
{   let current=parseInt(getComputedStyle(story).fontSize);
    story.style.fontSize=parseInt(current+5)+"px";
}
function alignC(){
    story.style.textAlign="center";
}
function rst()
{
    story.style.backgroundColor=dflt.bg;
    story.style.textAlign=dflt.al;
    story.style.fontSize=dflt.font;
}
color.addEventListener("click",change);
center.addEventListener("click",alignC);
reset.addEventListener("click",rst);
zoom.addEventListener("click",size);