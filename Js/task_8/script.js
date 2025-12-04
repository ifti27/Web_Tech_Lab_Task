const user=document.getElementById("user");
const roll=document.getElementById("roll");
const dpt=document.getElementById("dpt");

function sclt()
{
    if(user.value==="none")
    {
        roll.style.display="none";
        dpt.style.display="none";
    }   
    if(user.value==="student")
    {
        roll.style.display="block";
        dpt.style.display="none";
    }
    else if(user.value==="teacher")
    {
        dpt.style.display="block";
        roll.style.display="none";
    }
}
user.addEventListener("change",sclt);