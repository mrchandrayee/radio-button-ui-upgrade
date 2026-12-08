const premiumInputs=document.querySelectorAll('input[name="plan"]');
const message=document.querySelector("#selection-message");
premiumInputs.forEach(input=>{
  input.addEventListener("change",()=>{
    const plan=input.value==="monthly"?"Monthly":"Yearly";
    message.textContent=`Selected plan: ${plan}`;
  });
});
