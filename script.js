
const secondHand = document.querySelector(".second-hand");
const hourHand = document.querySelector(".hour-hand");
const minHand = document.querySelector(".min-hand");

function setDate (){
    const now = new Date();

    const seconds = now.getSeconds();
    const secondsDegree = (seconds/60)*360 + 91;
    secondHand.style.transform = `rotate(${secondsDegree}deg)`;

    const mins = now.getMinutes();
    const minsDegree = (mins/60)*360 + 91;
    minHand.style.transform = `rotate(${minsDegree}deg)`;

    const hours = now.getHours();
    const hoursDegree = (hours/12)*360 + 91;
    hourHand.style.transform = `rotate(${hoursDegree}deg)`;  
    
}

setInterval(setDate,1000);



let i = 0;
let faces = ["face1.jpeg","face2.jpeg","face3.jpeg","face4.jpeg"];

const emojis = document.querySelector(".clock-emoji");

function setEmojis() {
  emojis.style.backgroundImage = `url(./images/${faces[i]})`;
  i = (i + 1) % faces.length;
}


setInterval(setEmojis,60000);