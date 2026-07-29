var form=document.getElementById("expenseForm");

// Array

var services=["YouTube","Netflix","Spotify"];

var list=document.getElementById("serviceList");

services.forEach(function(item){

var li=document.createElement("li");

li.innerHTML=item;

list.appendChild(li);

});

// Function

function spendingLevel(expense,subscription){

var total=expense+(subscription*100);

if(total>=1500){

return "High Spending";

}

else if(total>=700){

return "Medium Spending";

}

else{

return "Low Spending";

}

}

form.addEventListener("submit",function(e){

e.preventDefault();

var name=document.getElementById("name").value.trim();

var roll=document.getElementById("roll").value;

var expense=document.getElementById("expense").value;

var subscription=document.getElementById("subscription").value;

if(name==""){

alert("Enter Name");

return;

}

if(roll==""){

alert("Enter Roll Number");

return;

}

if(expense<100 || expense>5000){

alert("Expense should be between 100 and 5000");

return;

}

if(subscription<0 || subscription>10){

alert("Subscriptions should be between 0 and 10");

return;

}

var message=spendingLevel(Number(expense),Number(subscription));

document.getElementById("result").innerHTML="Digital Spending Level : "+message;

localStorage.setItem("Student Name",name);

});