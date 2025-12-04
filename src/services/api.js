// Mock data with full-length songs (SoundHelix)
const MOCK_SONGS = [
    { id: 1, title: "Chaleya", artist: "Arijit Singh, Shilpa Rao", album: "Jawan", img: "https://picsum.photos/seed/201/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: 372 },
    { id: 2, title: "Heeriye", artist: "Jasleen Royal, Arijit Singh", album: "Heeriye", img: "https://picsum.photos/seed/202/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: 425 },
    { id: 3, title: "With You", artist: "AP Dhillon", album: "With You", img: "https://picsum.photos/seed/203/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: 340 },
    { id: 4, title: "Jhoome Jo Pathaan", artist: "Vishal-Shekhar", album: "Pathaan", img: "https://picsum.photos/seed/204/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: 320 },
    { id: 5, title: "Apna Bana Le", artist: "Arijit Singh", album: "Bhediya", img: "https://picsum.photos/seed/205/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", duration: 380 },
    { id: 6, title: "Maan Meri Jaan", artist: "King", album: "Champagne Talk", img: "https://picsum.photos/seed/206/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", duration: 310 },
    { id: 7, title: "Kesariya", artist: "Pritam, Arijit Singh", album: "Brahmastra", img: "https://picsum.photos/seed/207/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", duration: 410 },
    { id: 8, title: "Obsessed", artist: "Riar Saab", album: "Obsessed", img: "https://picsum.photos/seed/208/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", duration: 290 },
    { id: 9, title: "Shape of You", artist: "Ed Sheeran", album: "Divide", img: "https://picsum.photos/seed/209/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", duration: 350 },
    { id: 10, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", img: "https://picsum.photos/seed/210/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", duration: 320 },
    { id: 11, title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia", img: "https://picsum.photos/seed/211/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3", duration: 340 },
    { id: 12, title: "Peaches", artist: "Justin Bieber", album: "Justice", img: "https://picsum.photos/seed/212/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3", duration: 315 },
    { id: 13, title: "Stay", artist: "The Kid LAROI", album: "F*CK LOVE 3", img: "https://picsum.photos/seed/213/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3", duration: 300 },
    { id: 14, title: "Montero", artist: "Lil Nas X", album: "Montero", img: "https://picsum.photos/seed/214/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3", duration: 330 },
    { id: 15, title: "Good 4 U", artist: "Olivia Rodrigo", album: "SOUR", img: "https://picsum.photos/seed/215/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3", duration: 310 },
    { id: 16, title: "Kiss Me More", artist: "Doja Cat", album: "Planet Her", img: "https://picsum.photos/seed/216/300", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3", duration: 345 },
];

export const searchSongs = async (term) => {
    if (!term) return MOCK_SONGS;

    const lowerTerm = term.toLowerCase();
    const localMatches = MOCK_SONGS.filter(song =>
        song.title.toLowerCase().includes(lowerTerm) ||
        song.artist.toLowerCase().includes(lowerTerm) ||
        song.album.toLowerCase().includes(lowerTerm)
    );

    try {
        const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=50`);
        const data = await response.json();
        const apiResults = data.results.map(song => ({
            id: song.trackId,
            title: song.trackName,
            artist: song.artistName,
            album: song.collectionName,
            img: song.artworkUrl100.replace('100x100', '600x600'),
            url: song.previewUrl,
            duration: song.trackTimeMillis / 1000,
            date: new Date(song.releaseDate).toLocaleDateString(),
        }));

        // Filter out duplicates from API if they exist in local matches (by title)
        const uniqueApiResults = apiResults.filter(apiSong =>
            !localMatches.some(localSong => localSong.title.toLowerCase() === apiSong.title.toLowerCase())
        );

        return [...localMatches, ...uniqueApiResults];
    } catch (error) {
        console.error("Error fetching songs:", error);
        return localMatches;
    }
};
