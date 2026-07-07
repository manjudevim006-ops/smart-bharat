function sendMessage(){

let input=document.getElementById("question");

let chat=document.getElementById("chatBox");

let q=input.value.toLowerCase();

if(q=="") return;

chat.innerHTML+=`
<div class="user">
${input.value}
</div>
`;

let answer="Sorry, I don't know that yet.";

if(q.includes("aadhaar")){

answer="📄 Aadhaar Required Documents:<br><br>✔ Identity Proof<br>✔ Address Proof<br>✔ Mobile Number";

}

else if(q.includes("passport")){

answer="🛂 Passport Documents:<br><br>✔ Aadhaar<br>✔ PAN Card<br>✔ Birth Certificate";

}

else if(q.includes("driving")){

answer="🚗 Driving Licence:<br><br>Visit the nearest RTO or apply online.";

}

else if(q.includes("voter")){

answer="🗳️ Apply for a Voter ID through the Election Commission portal.";

}

chat.innerHTML+=`
<div class="bot">
${answer}
</div>
`;

input.value="";

chat.scrollTop=chat.scrollHeight;

}