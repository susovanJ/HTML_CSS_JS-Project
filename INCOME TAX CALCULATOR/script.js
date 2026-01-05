let form = document.querySelector("form");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let income = document.querySelector("#income");
    const ammount = parseInt(income.value);

    const result = document.querySelector("h2");
    let totalTax = 0;
    if(ammount <= 1200000){
        totalTax=0;
    }
    else if(ammount<=1600000){
        totalTax=(ammount-1200000)*0.15;
    }
    else if(ammount<=2000000){
        totalTax=(ammount-1600000)*0.20 + 60000;
    }
    else if(ammount<=2400000){
        totalTax=(ammount-2000000)*0.25 + 60000 + 80000;
    }
    else{
        totalTax = (ammount-2400000)*0.25 + 60000 + 80000 + 100000;
    }
    
    result.textContent = `Total Tax: ${totalTax}`
    form.reset();
});