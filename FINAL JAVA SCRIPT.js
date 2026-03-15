const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")

let animationId

function resizeCanvas(){

const dpr = window.devicePixelRatio || 1
const rect = canvas.getBoundingClientRect()

canvas.width = rect.width * dpr
canvas.height = rect.height * dpr

ctx.setTransform(dpr,0,0,dpr,0,0)

}

window.addEventListener("resize", resizeCanvas)


let score=0
let gameRunning=false


let player={width:160,height:20,x:0,y:0}
let ai={width:160,height:20,x:0,y:0}

let ball={
x:0,
y:0,
radius:14,
vx:3,
vy:3
}


let facts=[
"Sarcoma is a rare cancer that develops in bones or soft tissue.",
"Sarcomas make up about 1% of adult cancers.",
"Sarcoma can appear as a painless lump or swelling.",
"Sarcomas can develop in muscle, fat, nerves, or blood vessels.",
"Treatments may include surgery, chemotherapy, or radiation."
]

let usedFacts=[]


let keys={}
document.addEventListener("keydown",e=>keys[e.key]=true)
document.addEventListener("keyup",e=>keys[e.key]=false)



function movePaddleFinger(x){

player.x = x - player.width/2

if(player.x < 0) player.x = 0
if(player.x > canvas.clientWidth-player.width) player.x = canvas.clientWidth-player.width

}

canvas.addEventListener("touchstart",function(e){

const rect=canvas.getBoundingClientRect()
const touch=e.touches[0]

movePaddleFinger(touch.clientX-rect.left)

})

canvas.addEventListener("touchmove",function(e){

e.preventDefault()

const rect=canvas.getBoundingClientRect()
const touch=e.touches[0]

movePaddleFinger(touch.clientX-rect.left)

},{passive:false})



function startGame(){

hideAll()

document.getElementById("gameScreen").classList.remove("hidden")

resizeCanvas()
resetPositions()

score=0
updateScore()

gameRunning=true

cancelAnimationFrame(animationId)
gameLoop()

}



function updateScore(){
document.getElementById("score").innerText="Score: "+score
}


function restartGame(){
usedFacts=[]
startGame()
}


function showInstructions(){
hideAll()
document.getElementById("instructionsScreen").classList.remove("hidden")
}


function showCitations(){
hideAll()
document.getElementById("citationsScreen").classList.remove("hidden")
}


function goHome(){
hideAll()
document.getElementById("homeScreen").classList.remove("hidden")
}


function hideAll(){
document.querySelectorAll(".screen").forEach(s=>s.classList.add("hidden"))
document.getElementById("gameScreen").classList.add("hidden")
}



function resetPositions(){

player.x=canvas.clientWidth/2-player.width/2
player.y=canvas.clientHeight-80

ai.x=canvas.clientWidth/2-ai.width/2
ai.y=50

ball.x=canvas.clientWidth/2
ball.y=canvas.clientHeight/2

ball.vx=3*(Math.random()>0.5?1:-1)
ball.vy=3

}



function update(){

if(!gameRunning)return


if(keys["ArrowLeft"])player.x-=8
if(keys["ArrowRight"])player.x+=8

player.x=Math.max(0,Math.min(canvas.clientWidth-player.width,player.x))


ai.x+=(ball.x-ai.x-ai.width/2)*0.05


ball.x+=ball.vx
ball.y+=ball.vy


if(ball.x<0||ball.x>canvas.clientWidth)ball.vx*=-1



if(ball.y+ball.radius>player.y &&
ball.x>player.x &&
ball.x<player.x+player.width){

ball.vy=-Math.abs(ball.vy)

score++
updateScore()

showFact()

}



if(ball.y-ball.radius<ai.y+ai.height &&
ball.x>ai.x &&
ball.x<ai.x+ai.width){

ball.vy=Math.abs(ball.vy)

}



if(ball.y>canvas.clientHeight){

gameRunning=false

hideAll()
document.getElementById("gameOverScreen").classList.remove("hidden")

}

}



function draw(){

ctx.fillStyle="#1e6ed6"
ctx.fillRect(0,0,canvas.clientWidth,canvas.clientHeight)


ctx.strokeStyle="white"
ctx.lineWidth=6

ctx.beginPath()
ctx.moveTo(0,canvas.clientHeight/2)
ctx.lineTo(canvas.clientWidth,canvas.clientHeight/2)
ctx.stroke()


ctx.fillStyle="yellow"

ctx.fillRect(player.x,player.y,player.width,player.height)
ctx.fillRect(ai.x,ai.y,ai.width,ai.height)


ctx.fillStyle="white"

ctx.beginPath()
ctx.arc(ball.x,ball.y,ball.radius,0,Math.PI*2)
ctx.fill()

}



function gameLoop(){

update()
draw()

animationId=requestAnimationFrame(gameLoop)

}



function showFact(){

gameRunning=false

if(usedFacts.length===facts.length)usedFacts=[]

let available=facts.filter(f=>!usedFacts.includes(f))

let fact=available[Math.floor(Math.random()*available.length)]

usedFacts.push(fact)

document.getElementById("factText").innerText=fact
document.getElementById("factPopup").classList.remove("hidden")

}



function resumeGame(){

document.getElementById("factPopup").classList.add("hidden")
gameRunning=true

}