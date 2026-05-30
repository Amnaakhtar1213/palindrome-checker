const input = document.getElementById("input");

function reverseStr(str){
 return str.split("").reverse().join("")
}

function check(){
  const value = input.value;
 
  const reverse = reverseStr(value);

  if(value === reverse){
    alert("P A L E N D R O M E")
  } else {
    alert("not today!")
  }

  input.value = ""
}

