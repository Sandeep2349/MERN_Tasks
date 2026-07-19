const form = document.getElementById("mainform");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("username").value;

    const email = document.getElementById("email").value;

    console.log(
        `[Form Submission] Name: ${name}, Email: ${email}`
    );

    alert("Form Submitted Successfully!");
});

const iframe = document.querySelector("iframe");

iframe.addEventListener("load", function(){

    console.log("[i-frame Loaded]");
});

const audio = document.getElementById("audioPlayer");

audio.addEventListener("play", function(){

    console.log(
        `[Audio] Played: song.mp3 | Duration: ${Math.round(audio.duration)}s`
    );
});

const video = document.getElementById("videoPlayer");

video.addEventListener("play", function(){

    console.log(
        `[Video] Played: video.mp4`
    );
});

window.addEventListener("resize", ()=>{

    if(window.innerWidth<768){

        console.log(
            "[Layout] Columns collapsed on mobile breakpoint"
        );
    }

});
console.log(event);