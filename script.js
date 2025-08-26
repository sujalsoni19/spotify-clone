console.log("JS working")


let currentSong = new Audio();

let songs = [];

let currFolder;


document.getElementById("first-svg").addEventListener("click", () => {
    const searchBar = document.querySelector(".small-searchbar");
    if (searchBar.style.display === "flex") {
        searchBar.style.display = "none";
    } else {
        searchBar.style.display = "flex";
    }
})

document.getElementById("second-svg").addEventListener("click", () => {
    document.querySelector(".nav-list").style.display = "flex";
})

document.getElementById("cross").addEventListener("click", () => {
    document.querySelector(".nav-list").style.display = "none";
})

document.getElementById("music-menu").addEventListener("click", () => {
    document.querySelector(".left-hidden").style.display = "block";
})

document.getElementById("cross-hid").addEventListener("click", () => {
    document.querySelector(".left-hidden").style.display = "none";
})

document.querySelector("#volume-btn").addEventListener("click", () => {
    const volBar = document.querySelector("#volrange");
    if (volBar.style.display === "block") {
        volBar.style.display = "none";
    } else {
        volBar.style.display = "block";
    }
})

document.getElementById("volrange").addEventListener("input", () => {
    currentSong.volume = document.getElementById("volrange").value / 100;
    if (currentSong.volume == 0) {
        document.querySelector(".volsvg").querySelector("img").src = "images/volmute.svg";
    }
    else {
        document.querySelector(".volsvg").querySelector("img").src = "images/volume.svg";
    }

})

function playMusic(song) {
    currentSong.src = `${currFolder}/${song}/`
    currentSong.play()
    console.log("audio is played");
    document.getElementById("play-pause").src = "images/pause.svg"

    document.querySelector(".songinfo").innerHTML = song
    document.querySelector(".song-duration").innerHTML = "00:00/00:00"

    document.querySelectorAll(".song-card").forEach((card) => {
        let csong = card.querySelector("#song-title span").innerHTML.trim();
        let dbtn = card.querySelector("#play-now-btn");
        if (song.trim() == csong) {
            dbtn.innerHTML = `<img src="images/musicplay.svg" id="btn-in-card" alt="play-icon">`
        }
        else {
            dbtn.innerHTML = `<span>Play Now</span>
                <img src="images/playincard.svg" id="btn-in-card" alt="play-icon">`

        }
    })

    document.querySelectorAll(".song-card-hid").forEach((card) => {
        let csong = card.querySelector("#song-title-hid span").innerHTML.trim();
        let dbtn = card.querySelector("#play-now-btn-hid");
        if (song.trim() == csong) {
            dbtn.innerHTML = `<img src="images/musicplay.svg" id="btn-in-card" alt="play-icon">`;
        } else {
            dbtn.innerHTML = `<span>Play Now</span>
                <img src="images/playincard.svg" id="btn-in-card" alt="play-icon">`;
        }
    });

}

async function getSongs(folder) {
    currFolder = folder
    console.log(currFolder)
    let response = await fetch(`http://127.0.0.1:3000/${currFolder}`)
    let data = await response.text()
    let div = document.createElement("div")
    div.innerHTML = data
    let as = div.querySelectorAll("a")
    songs = []
    as.forEach((element) => {
        if (element.href.endsWith(".mp3")) {
            songs.push(element.textContent)

        }
    })



    let songlist = document.querySelector(".left-card-container")
    let songlisthid = document.querySelector(".left-card-container-hid")

    songlist.innerHTML = ""
    songlisthid.innerHTML = ""

    songs.forEach((element) => {

        songlist.innerHTML += `<div class="song-card">
            <div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#000000" fill="none">
                    <circle cx="6.5" cy="18.5" r="3.5" stroke="white" stroke-width="1.5" />
                    <circle cx="18" cy="16" r="3" stroke="white" stroke-width="1.5" />
                    <path d="M10 18.5L10 7C10 6.07655 10 5.61483 10.2635 5.32794C10.5269 5.04106 11.0175 4.9992 11.9986 4.91549C16.022 4.57222 18.909 3.26005 20.3553 2.40978C20.6508 2.236 20.7986 2.14912 20.8993 2.20672C21 2.26432 21 2.4315 21 2.76587V16" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M10 10C15.8667 10 19.7778 7.66667 21 7" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </div>
            <div id="song-title">
                <span>${element}</span>
                <span>sujal</span>
            </div>
            <div id="play-now-btn">
                <span>Play Now</span>
                <img src="images/playincard.svg" id="btn-in-card" alt="play-icon">
            </div>
        </div>`

        songlisthid.innerHTML += `<div class="song-card-hid">
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#000000" fill="none">
                <circle cx="6.5" cy="18.5" r="3.5" stroke="white" stroke-width="1.5" />
                <circle cx="18" cy="16" r="3" stroke="white" stroke-width="1.5" />
                <path d="M10 18.5L10 7C10 6.07655 10 5.61483 10.2635 5.32794C10.5269 5.04106 11.0175 4.9992 11.9986 4.91549C16.022 4.57222 18.909 3.26005 20.3553 2.40978C20.6508 2.236 20.7986 2.14912 20.8993 2.20672C21 2.26432 21 2.4315 21 2.76587V16" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M10 10C15.8667 10 19.7778 7.66667 21 7" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
        <div id="song-title-hid">
            <span>${element}</span>
            <span>sujal</span>
        </div>
        <div id="play-now-btn-hid">
            <span>Play Now</span>
            <img src="images/playincard.svg" id="btn-in-card" alt="play-icon">
        </div>
    </div>`

    })

    document.querySelectorAll(".song-card").forEach((element) => {
        element.addEventListener("click", (e) => {
            console.log("clicked")
            playMusic(e.currentTarget.querySelector("#song-title").firstElementChild.innerHTML)
        })

    })

    document.querySelectorAll(".song-card-hid").forEach((element) => {
        element.addEventListener("click", (e) => {
            console.log("clicked")
            playMusic(e.currentTarget.querySelector("#song-title-hid").firstElementChild.innerHTML)
        })

    })

    return songs;

}



async function displayAlbums() {
    let response = await fetch(`http://127.0.0.1:3000/songs`)
    let data = await response.text()
    let div = document.createElement("div")
    div.innerHTML = data
    let as = div.querySelectorAll("a")
    let cardCont = document.querySelector(".right-card-container")
    for (let index = 0; index < as.length; index++) {
        e = as[index];
        if (e.href.includes("/songs")) {
            let folder = e.href.split("/songs/")[1].slice(0, -1)
            let a = await fetch(`http://127.0.0.1:3000/songs/${folder}/info.json`)
            let response = await a.json()
            cardCont.innerHTML = cardCont.innerHTML + `<div class="right-card" data-folder="${folder}">
                    <img src="songs/${folder}/cover.jpg">
                    <h3><span>${response.title}</span></h3>
                    <h5><span>${response.description}</span></h5>
                    <div class="play">
                        <svg data-encore-id="icon" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24">
                            <path
                                d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606">
                            </path>
                        </svg>
                    </div>
                </div>`
        }

    }

    document.querySelectorAll(".right-card").forEach((e) => {
        e.addEventListener("click", async (c) => {
            document.querySelector(".audio-player").style.visibility = "visible";
            songs = await getSongs(`songs/${c.currentTarget.dataset.folder}`)
            playMusic(songs[0])

            const mediaQuery = window.matchMedia('(max-width: 750px)');

            if (mediaQuery.matches) {
                document.querySelector(".left-hidden").style.display = "block";
            }
        })

    });



}

async function main() {

    await displayAlbums()



    function secondsToMinutesSeconds(seconds) {
        if (isNaN(seconds) || seconds < 0) {
            return "00:00";
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(remainingSeconds).padStart(2, '0');

        return `${formattedMinutes}:${formattedSeconds}`;
    }




    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".song-duration").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
        const percent = (currentSong.currentTime / currentSong.duration) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        document.querySelector(".progress").style.width = percent + "%";
    })

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        document.querySelector(".progress").style.width = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    })

    document.getElementById("play-pause-div").addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()
            document.getElementById("play-pause").src = "images/pause.svg"
        }
        else {
            currentSong.pause()
            document.getElementById("play-pause").src = "images/play.svg"
        }
    })

    function slashremove(songtitle) {
        return songtitle.replace("/", "")
    }

    document.getElementById("previous").addEventListener("click", () => {
        console.log("previous clicked");
        let index = songs.indexOf(slashremove(currentSong.getAttribute("src").split(`${currFolder}/`)[1]));
        console.log(index, currFolder);
        if (index === 0) {
            playMusic(songs[songs.length - 1]);
        } else {
            playMusic(songs[index - 1]);
        }

    });

    document.getElementById("next").addEventListener("click", () => {
        console.log("next clicked");
        let index = songs.indexOf(slashremove(currentSong.getAttribute("src").split(`${currFolder}/`)[1]));
        console.log(index, currFolder);
        if (index === songs.length - 1) {
            playMusic(songs[0]);
        } else {
            playMusic(songs[index + 1]);
        }
    });


}

main()



