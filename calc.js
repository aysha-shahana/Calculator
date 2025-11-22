let sumresult = document.getElementById("display");

function btnclick(value){
    display.value += value
}

function clearvalues(){
    display.value="";
}

function findresult(){
    let result= eval(display.value)
    display.value=result;
}

function backspace(){
    display.value = display.value.slice(0,-1);
}