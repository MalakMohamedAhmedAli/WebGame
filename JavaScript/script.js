// start screen
const startScreen=document.getElementById("startScreen")
const startBtn=document.getElementById("start")
//game container
const gameContainer=document.getElementById("gameContainer")
//header
const score=document.getElementById("score")
const lives=document.getElementById("live")
const pause=document.getElementById("pause")
const pauseIcon=pause.querySelector("i")
//basket
const basket=document.getElementById("basket")
//fruits
let fruit=document.createElement("img")
const fruitArr=[
    "../Assests/images/cherry.png",
    "../Assests/images/graps.png",
    "../Assests/images/orange.png",
    "../Assests/images/pear.png",
    "../Assests/images/apple.png",
    "../Assests/images/Kiwi.png"
]
//game over
const gameOver=document.getElementById("gameOver")
//audio
const catchSound=document.getElementById("catchSound")
const gameOverSound=document.getElementById("gameOverSound")

let scoreValue=0;
let livesValue=3;

let isPaused=false;
let gameStarted=false;
let gameLoop

let basketPlace
startBtn.addEventListener("click",function(){
    startScreen.style.display="none"
    gameContainer.style.display="block"
    basketPlace=(gameContainer.clientWidth- basket.clientWidth)/2
    basket.style.left=basketPlace+"px"

    gameContainer.appendChild(fruit)
    fruit.style.top="50px"

    creatFruit()
    gameLoop= setInterval(function(){
    movingFruits(fruit);
    collisionDetection()},
    10)
})
gameContainer.addEventListener("mousemove", function(event) {
    basketPlace = event.clientX - gameContainer.getBoundingClientRect().left - basket.clientWidth / 2;
    if (basketPlace < 0) {
        basketPlace = 0;
    }
    if (basketPlace > gameContainer.clientWidth - basket.clientWidth) {
        basketPlace = gameContainer.clientWidth - basket.clientWidth;
    }
    basket.style.left = basketPlace + "px";
});
pause.addEventListener("click",function(){
if(!isPaused){
    clearInterval(gameLoop)
    isPaused=true
    pauseIcon.classList.remove("fa-pause")
    pauseIcon.classList.add("fa-play")
}
    else{
    gameLoop= setInterval(function(){
    movingFruits(fruit);
    collisionDetection()},
    10)
    isPaused=false
    pauseIcon.classList.remove("fa-play")
    pauseIcon.classList.add("fa-pause")
    }

})

document.addEventListener("keydown",function(event){
    if(event.key==="ArrowRight"){
    if(basketPlace<gameContainer.clientWidth- basket.clientWidth){
    basketPlace+=20
    basket.style.left=basketPlace +"px"
    if(isPaused){
        return
    }
    }}
    else if(event.key==="ArrowLeft"){
        if(basketPlace>0){
    basketPlace-=20
    basket.style.left=basketPlace +"px"
    }}

})

let fruitTop=50
let speed=1
function movingFruits(fruit){
if(fruitTop<gameContainer.clientHeight-fruit.clientHeight ){
fruitTop+=speed
fruit.style.top=fruitTop+"px"
}
}

function collisionDetection(){
    const basketRect=basket.getBoundingClientRect()
    const fruitRect= fruit.getBoundingClientRect()
    console.log(fruitRect)
    console.log(basketRect)
    if(fruitRect.bottom>=basketRect.top&&
        fruitRect.top<=basketRect.bottom&&
        fruitRect.right>=basketRect.left&&
        fruitRect.left<=basketRect.right ){
        fruit.remove()
        scoreValue++
        catchSound.currentTime=0
        catchSound.play()
        if(scoreValue%2===0){
        speed++
}
        score.textContent=scoreValue
        creatFruit()
}
if(fruitTop>=gameContainer.clientHeight-fruit.clientHeight){
    livesValue--
    lives.textContent=livesValue
    fruit.remove()
    creatFruit()
}
if(livesValue===0){
gameContainer.style.display="none"
gameOver.style.display="flex"
gameOverSound.currentTime=0
gameOverSound.play()
}
}

function creatFruit(){
fruit=document.createElement("img")
const randomIndex=Math.floor(Math.random()*fruitArr.length)
fruit.src=fruitArr[randomIndex]
fruit.classList.add("fruit")
const randomLeft=Math.floor(Math.random()*(gameContainer.clientWidth-fruit.clientWidth))
fruit.style.left=randomLeft+"px"
gameContainer.appendChild(fruit)
fruitTop=50
fruit.style.top=fruitTop+"px"
}



