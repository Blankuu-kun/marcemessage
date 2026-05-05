const song = document.getElementById("song");
const status = document.getElementById("status"); 
const song_image = document.getElementById("song_image"); 

function play(){
    
}

song_image.addEventListener("pointerdown", () =>{
    console.log("clicked");
    if (song.paused){
        song.play(); 
        status.textContent = "🎵 Playing Yellow - Coldplay";  
    }
    else{
        console.log("pausing");
        song.pause();
        status.textContent = "⏸️ Paused";
    }
})