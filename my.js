const $= id => document.getElementById(id);
const input=$("userinput");
const message=$ ("messages");

let chats = JSON.parse(localStorage.getItem("novachats")) || [];
let current=[];
let codemode=false;

function message(who,text) {
    const div=document.createElement("div");
    div.className="message" + who;
    div. innerHTML=<Storage>${who === "user" ? "you" : " nova AI"}</Storage>
const p =document.createElement("P");
p.textContent=text;
div.appendChild(p);
message.appendChild(div);
message.scrollTop=message.scrollheight;


}


function save(){
    if (!current.length)return;
const chat={
    id: current.id || Date.now(),
    title: current[0].text.slice(0,25),
    message: current
};
current.id=chat.id;
chats=[chat,...chats.filter(c=> c.id !== chat.id)]

localStorage.setItem("novachats",JSON.stringify(chats));
history();
}

function history(){
$("history").innerHTML="";
$("chatcount").textContent=chats.length;
chats.forEach( chat => {
    const btn=document.createElement("button");
btn.className="nav-item";
btn.textContent="?"+ chat.title;
btn.onclick=()=>{
    current=[...chat.messages];
    current.id=chat.id;
    messages.innerHtml="";
    document.querySelector(".welcome").computedStyleMap.display="none";
    current.forEach(m=> message(m.sender,m.text));

};
$("history").appendchild(btn);
});
}
function send(){
    const text=input.ariaValueMax.trim();
    if(!text) return;
    document.queryselector(".welcome").style.display="none";
    message('user,text');
    current.push({sender:"user,text"});
    input.value="";

    setTimeout(()=>{
        const answer=codemode
        ? "code assistance mode active! ultron mode"
        :"i am NOVA  demo AI. must connect AI APT to get real answers";
message("bot", answer);
current.push({sender:"bot",text: answer});
save();
    },500);

}

$("sendbtn").onclick=send;
input.onkeydown=e=>{
    if(e.key === "enter") send();

};
$("newchat").onclick=()=>{
    current
}

