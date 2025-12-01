
console.log("Welcome to Spotify Clone 🎵");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterplay');
let myProgressBar = document.getElementById('myProgressBar');
let songInfoSpan = document.querySelector('.songInfo span');
let coverImage = document.getElementById('coverImage');

let songs = [
    { songName: "Hawayein - Arijit Singh", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "Saiyaara - Mohit Chauhan", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Tera Zikr - Darshan Raval", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "Kasturi - Papon", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Titli - Chinmayi", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Tum Se - Raghav Chaitanya", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Main Rahoon Ya Na Rahoon - Armaan Malik", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" }
];

// Reset all small play buttons
function makeAllPlays() {
    Array.from(document.getElementsByClassName('songlistplay')).forEach((el) => {
        let icon = el.querySelector('i');
        icon.classList.remove('fa-circle-pause');
        icon.classList.add('fa-circle-play');
    });
}

// Play a specific song
function playSong(index) {
    makeAllPlays();

    songIndex = index;
    audioElement.src = songs[index].filePath;
    audioElement.currentTime = 0;
    audioElement.play();

    // Update bottom bar UI
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
    songInfoSpan.innerText = songs[index].songName;
    coverImage.src = songs[index].coverPath;

    // Highlight correct small icon
    let icon = document.querySelectorAll('.songlistplay i')[index];
    if (icon) {
        icon.classList.remove('fa-circle-play');
        icon.classList.add('fa-circle-pause');
    }
}

// Handle master play/pause button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        playSong(songIndex);
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        makeAllPlays();
    }
});

// Update progress bar as song plays
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

// Seek functionality (dragging progress bar)
myProgressBar.addEventListener('input', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// When song ends, reset icons
audioElement.addEventListener('ended', () => {
    makeAllPlays();
    masterPlay.classList.remove('fa-circle-pause');
    masterPlay.classList.add('fa-circle-play');
});

// Handle song item clicks
let songItems = Array.from(document.getElementsByClassName('songItem'));
songItems.forEach((element, i) => {
    element.querySelector('.songlistplay i').addEventListener('click', (e) => {
        if (songIndex === i && !audioElement.paused) {
            // Pause if same song clicked again
            audioElement.pause();
            e.target.classList.remove('fa-circle-pause');
            e.target.classList.add('fa-circle-play');
            masterPlay.classList.remove('fa-circle-pause');
            masterPlay.classList.add('fa-circle-play');
        } else {
            // Play selected song
            playSong(i);
        }
    });
});

// Previous button
document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = songs.length - 1;
    } else {
        songIndex -= 1;
    }
    playSong(songIndex);
});

// Next button
document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= songs.length - 1) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }
    playSong(songIndex);
});
