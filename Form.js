function feedback(){
  const age=document.getElementById("age").value;
    const name=document.getElementById("name").value;
    let selectedSkills=[];
    if(document.getElementById("Python").checked){
        selectedSkills.push("Python");
    }
     if(document.getElementById("JavaScript").checked){
        selectedSkills.push("JavaScript");
    }
     if(document.getElementById("CSS").checked){
        selectedSkills.push("CSS");
    }
    if(selectedSkills.length===0){
        selectedSkills.push("None");
    }

  document.getElementById("exp").innerHTML=`My name is ${name}, I am ${age} years old and my skills are ${selectedSkills.join()}.`;
    document.getElementById("heading").innerHTML=`Welcome ${name}!`;
};

document.querySelector(".itform").addEventListener("submit",function(event){
    event.preventDefault();
    feedback();
});
    