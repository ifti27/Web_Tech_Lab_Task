const text=document.getElementById("text");
const btn=document.getElementById("analyze");
const rslt=document.getElementById("result");
function result()
{
    let len=text.value.length;
    let words=text.value.trim().split(/\s+/).length;
    let re=text.value.split("").reverse().join("");
    rslt.innerHTML = "Characters: " + len;
    rslt.innerHTML += "<br>Words: " + words;
    rslt.innerHTML += "<br>Reverse: " + re;
    text.value="";
}
btn.addEventListener("click",result);