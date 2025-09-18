console.log("Hello World");

async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    let songs = [];
    for (let i = 0; i < as.length; i++) {
        let a = as[i];
        if (a.href.endsWith(".mp3")) {
            songs.push(a.href);
        }
    }
    return songs;
}   
async function main(){
    let songs = await getSongs();
    console.log(songs);

    var audio = new Audio(songs[]);
    audio.play();
}
main();
