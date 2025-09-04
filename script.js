let sentence = document.getElementById("sentence")
let input = document.getElementById("input")
console.log(sentence.textContent);
let cur_sen = sentence.textContent
cur_sen=cur_sen.split("").map(each_ch => `<span>${each_ch}</span>`).join("")
sentence.innerHTML=cur_sen

let all_ch=document.querySelectorAll("span")
document.body.addEventListener("keyup",function(e){
    for(let i=0; i<input.value.length; i++){
        if(input.value[i]==all_ch[i].textContent){
            all_ch[i].style.color="white"
        }
        else{
            all_ch[i].style.color="red"
        }


    }

    for(let i=input.value.length; i<all_ch.length; i++){
        all_ch[i].style.color="black"
    } 
    
})













