const mode=document.getElementById("mode");
const header=document.getElementById("header");
const main=document.getElementById("main");
const footer=document.getElementById("footer");
const nav=document.getElementById("nav");
const dark={
    background:"gray",
    text:"white"
}
const light={
    headerbg:getComputedStyle(header).backgroundColor,
    footerbg:getComputedStyle(footer).backgroundColor,
    mainbg:getComputedStyle(main).backgroundColor,
    navbg:getComputedStyle(nav).backgroundColor,
    text:getComputedStyle(main).color
}
let theme="Dark Mode";
function themeChange(Theme)
{
    if(Theme==="Light Mode")
    {
        theme="Dark Mode";
        mode.innerHTML=theme;
        header.style.backgroundColor=light.headerbg;
        footer.style.backgroundColor=light.footerbg;
        main.style.backgroundColor=light.mainbg;
        nav.style.backgroundColor=light.navbg;
        header.style.color=light.text;
        main.style.color=light.text;
        footer.style.color=light.text;
        nav.style.color=light.text;
        document.body.style.backgroundColor="white";
    }
    else{
        theme="Light Mode";
        mode.innerHTML=theme;
        header.style.backgroundColor=dark.background;
        footer.style.backgroundColor=dark.background;
        main.style.backgroundColor=dark.background;
        nav.style.backgroundColor=dark.background;
        header.style.color=dark.text;
        footer.style.color=dark.text;
        main.style.color=dark.text;
        nav.style.color=dark.text;
        document.body.style.backgroundColor="rgba(54, 52, 52, 1)";
    }

}   
mode.addEventListener("click",function(){themeChange(theme)});