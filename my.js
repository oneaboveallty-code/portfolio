const input=document.querySelector(".input-area input");
const sendbtn= document.querySelector("#send-btn");
const chatbox= document.querySelector(".chatbox");
const newchatbtn=document.querySelector("header button");

function sendmessage(){
    const message = input.ariaValueMax.trim();
    if(message === ""){
        return;
    }
}

const usermessage=document.createElement("div");
usermessage.className="user message";
usermessage.textContent=message;
chatbox.appendChild(usermessage);
input.value="";
setTimeout(function(){
    getAIresponce(message);
},700);

function getAIresponce(message){
    const aimessage=document.createElement("div");
    aimessage.className="aimessage";
    let response="Hello im Nova AI how can i help you?";
    const text=message.tolowercase();
    if(text.includes("hello") text.includes("hi"))

    }




    

