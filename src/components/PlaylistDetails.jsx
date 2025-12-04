import React, { useEffect, useState } from 'react';
import { Clock, Play, Heart, MoreHorizontal, PanelLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { searchSongs } from '../services/api';

const PlaylistDetails = ({ playlist, onBack, onForward, onSongPlay, currentSong, isPlaying, toggleSidebar, isSidebarVisible }) => {
    const [songs, setSongs] = useState([]);

    useEffect(() => {
        const fetchPlaylistSongs = async () => {
            // Fetch real Hindi songs from API
            const results = await searchSongs('Arijit Singh Hindi');
            setSongs(results.slice(0, 10));
        };
        fetchPlaylistSongs();
    }, []);

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="main-view playlist-view" style={{ position: 'relative' }}>
            <div className="top-bar" style={{
                position: 'absolute',
                width: '100%',
                zIndex: 50,
                background: 'transparent',
                justifyContent: 'space-between',
                display: 'flex',
                alignItems: 'center',
                padding: '0 32px',
                height: '64px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button
                        onClick={toggleSidebar}
                        style={{
                            background: 'rgba(0,0,0,0.3)',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px',
                            borderRadius: '50%'
                        }}
                        title={isSidebarVisible ? "Collapse Sidebar" : "Expand Sidebar"}
                    >
                        <PanelLeft size={24} />
                    </button>
                    <div className="nav-buttons" style={{ display: 'flex', gap: '8px' }}>
                        <button className="circle-btn" title="Go back" onClick={onBack} style={{ background: 'rgba(0,0,0,0.3)' }}>
                            <ChevronLeft size={22} color="white" />
                        </button>
                        <button className="circle-btn" title="Go forward" onClick={onForward} style={{ background: 'rgba(0,0,0,0.3)' }}>
                            <ChevronRight size={22} color="white" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Header */}
            <div className="playlist-header" style={{ paddingTop: '80px' }}>
                <img src={playlist.img} alt={playlist.title} className="playlist-cover" />
                <div className="playlist-info">
                    <span className="playlist-type">Playlist</span>
                    <h1 className="playlist-title">{playlist.title}</h1>
                    <div className="playlist-meta">
                        <span className="text-white">Melodio</span>
                        <span className="text-white">•</span>
                        <span className="text-subdued">1,234,567 likes</span>
                        <span className="text-white">•</span>
                        <span className="text-subdued">50 songs,</span>
                        <span className="text-subdued opacity-70">about 3 hr 15 min</span>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="playlist-content">
                <div className="playlist-controls">
                    <button className="play-btn-large">
                        <Play fill="black" size={28} className="ml-1" />
                    </button>
                    <button className="action-btn">
                        <Heart size={32} />
                    </button>
                    <button className="action-btn">
                        <MoreHorizontal size={32} />
                    </button>
                </div>

                {/* Table Header */}
                <div className="song-table-header">
                    <span>#</span>
                    <span>Title</span>
                    <span>Album</span>
                    <span>Date added</span>
                    <div className="flex justify-end"><Clock size={16} /></div>
                </div>

                {/* Songs List */}
                <div className="song-list">
                    {songs.map((song, index) => (
                        <div
                            key={song.id}
                            className={`song-row group ${currentSong?.id === song.id ? 'active' : ''}`}
                            onClick={() => onSongPlay(song, songs)}
                        >
                            <span className="song-index">
                                <span className={`index-number ${currentSong?.id === song.id && isPlaying ? 'hidden' : 'group-hover-hidden'}`}>
                                    {currentSong?.id === song.id && isPlaying ? <img src="https://open.spotifycdn.com/cdn/images/equaliser-animated-green.f93a2ef4.gif" alt="playing" className="h-3" /> : (index + 1)}
                                </span>
                                <span className={`play-icon ${currentSong?.id === song.id ? 'visible' : ''}`}>
                                    <Play size={12} fill={currentSong?.id === song.id ? '#1ed760' : 'white'} />
                                </span>
                            </span>

                            <div className="song-title-col">
                                <img src={song.img} alt={song.title} className="song-img" />
                                <div className="flex flex-col">
                                    <span className={`song-name ${currentSong?.id === song.id ? 'text-accent' : ''}`}>{song.title}</span>
                                    <span className="song-artist">{song.artist}</span>
                                </div>
                            </div>

                            <span className="song-album">{song.album}</span>
                            <span className="song-date">{song.date}</span>
                            <div className="song-duration">{formatDuration(song.duration)}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlaylistDetails;
