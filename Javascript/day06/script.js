function on(){
    const On = document.getElementById("circle");

    On.style.backgroundColor = "yellow";

    On.style.position= "fixed";
    On.style.bottom = "0px";

    On.textContent = "heyyy"
}

function off(){
    const Off = document.getElementById("circle");

    Off.style.backgroundColor = "black";

    Off.textContent = "hello again"

    // Off.style.top = "20px";
}

const getTest = document.getElementsByClassName("test")

console.log(getTest)
getTest[0].style.backgroundColor = "yellow"
