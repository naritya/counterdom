let countvalue= document.getElementById("countvalue");
countvalue.value=0;
countvalue.innerHTML= countvalue.value

const increment= ()=>{ 
    countvalue.value++; 
    countvalue.innerHTML= countvalue.value;
}

const decrement= ()=>{ 
    countvalue.value--; 
    if(countvalue.value<0){
      alert ("value cannot go less than 0")
    }
    else
    countvalue.innerHTML= countvalue.value;
}

const clearall=()=>{
    countvalue.value=0;
        countvalue.innerHTML= countvalue.value;

}