const parent = document.querySelector("#parent");

parent.addEventListener("click",(e)=>{
    let child = e.target;
    document.body.style.backgroundColor = child.id;
    
});