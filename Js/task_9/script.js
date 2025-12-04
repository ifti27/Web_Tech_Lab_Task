const greet=document.getElementById("greet");
const about=document.getElementById("about");
const project=document.getElementById("project");
const contact=document.getElementById("contact");
const aboutbtn=document.getElementById("abt");
const probtn=document.getElementById("pjt");
const conbtn=document.getElementById("con");
const nametf=document.getElementById("name");
const email=document.getElementById("email");
const msg=document.getElementById("message");
const nameErr=document.getElementById("nameErr");
const emailErr=document.getElementById("emailErr");
const msgErr=document.getElementById("msgErr");
const nameRegex=/^[A-Za-z\s]+$/;
const emailRegex=/\S+@\S+\.\S+/;
let d = new Date();
let h = d.getHours();
if(h>=5 && h<12)
{
    greet.innerText="Good Morning";
}
else if(h>=12 && h<15)
{
    greet.innerText="Good Noon";
}
else if(h>=15 && h<17)
{
    greet.innerText="Good Afternoon";
}
else
{
    greet.innerText="Good Evening";
}
let abtbg=getComputedStyle(aboutbtn).backgroundColor;
let probg=getComputedStyle(probtn).backgroundColor;
let conbg=getComputedStyle(conbtn).backgroundColor;
function abt()
{
    aboutbtn.style.backgroundColor = "black";
    probtn.style.backgroundColor=probg;
    conbtn.style.backgroundColor=conbg;
    aboutbtn.style.color = "white";
    about.style.display="block";
    project.style.display="none";
    contact.style.display="none";

}
function pjt()
{
    probtn.style.backgroundColor = "black";
    aboutbtn.style.backgroundColor=abtbg;
    conbtn.style.backgroundColor=conbg;
    probtn.style.color = "white";
    about.style.display="none";
    project.style.display="block";
    contact.style.display="none";

}
function con()
{
    conbtn.style.backgroundColor = "black";
    aboutbtn.style.backgroundColor=abtbg;
    probtn.style.backgroundColor=probg;
    conbtn.style.color = "white";
    about.style.display="none";
    project.style.display="none";
    contact.style.display="block";

}
function formValidate()
{
    let hasErr=false;
    if(nametf.value.trim()==="")
    {
        hasErr=true;
        nameErr.innerHTML="name can not be empty";
        nameErr.style.color="red";
    }
    else
    {
        if(!nameRegex.test(nametf.value.trim()))
        {
            hasErr=true;
            nameErr.innerHTML="nenter a valid name";
            nameErr.style.color="red";
        }
    }
    if(email.value.trim()==="")
        {
            hasErr=true;
            emailErr.innerHTML="email can not be empty";
            emailErr.style.color="red";
        }
    else{
        if(!emailRegex.test(email.value.trim()))
        {
            hasErr=true;
            emailErr.innerHTML="enter a valid email";
            emailErr.style.color="red";
        }

    }
    if(msg.value.trim().length<10)
    {
        hasErr=true;
        msgErr.innerHTML="message must have 10 character";
        msgErr.style.color="red";
    }
    return !hasErr;
}
aboutbtn.addEventListener("click",abt);
probtn.addEventListener("click",pjt);
conbtn.addEventListener("click",con);