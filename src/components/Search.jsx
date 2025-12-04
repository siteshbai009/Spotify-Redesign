import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, Play, Clock, PanelLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { searchSongs } from '../services/api';

const Search = ({ onSongPlay, currentSong, isPlaying, toggleSidebar, isSidebarVisible, onBack, onForward }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    // Initial search to show some content
    useEffect(() => {
        handleSearch('Bollywood');
    }, []);

    const handleSearch = async (term) => {
        if (!term) return;
        setLoading(true);
        const songs = await searchSongs(term);
        setResults(songs);
        setLoading(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleSearch(query);
    };

    const formatDuration = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="main-view">
            <div style={{
                padding: '16px 32px',
                backgroundColor: '#121212',
                position: 'sticky',
                top: 0,
                zIndex: 20,
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button
                        onClick={toggleSidebar}
                        style={{
                            background: '#121212',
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
                        <button className="circle-btn" title="Go back" onClick={onBack} style={{ background: '#000' }}>
                            <ChevronLeft size={22} color="white" />
                        </button>
                        <button className="circle-btn" title="Go forward" onClick={onForward} style={{ background: '#000' }}>
                            <ChevronRight size={22} color="white" />
                        </button>
                    </div>
                </div>
                <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '800px' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: 'white',
                        borderRadius: '9999px',
                        padding: '0 32px',
                        height: '80px',
                        width: '100%'
                    }}>
                        <SearchIcon size={40} color="#121212" style={{ minWidth: '40px' }} />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="What do you want to listen to?"
                            style={{
                                border: 'none',
                                outline: 'none',
                                fontSize: '28px',
                                fontWeight: '700',
                                color: '#000000',
                                backgroundColor: 'transparent',
                                marginLeft: '20px',
                                width: '100%',
                                height: '100%'
                            }}
                            autoFocus
                        />
                    </div>
                </form>
            </div>

            <div className="content-spacing">
                <h2 className="section-title">
                    {query ? `Results for "${query}"` : 'Top Results'}
                </h2>

                {loading ? (
                    <div className="text-subdued">Searching...</div>
                ) : (
                    <div className="song-list">
                        <div className="song-table-header">
                            <span>#</span>
                            <span>Title</span>
                            <span>Album</span>
                            <div className="flex justify-end"><Clock size={16} /></div>
                        </div>
                        {results.map((song, index) => (
                            <div
                                key={song.id}
                                className={`song-row group ${currentSong?.id === song.id ? 'active' : ''}`}
                                onClick={() => onSongPlay(song, results)}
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
                                <div className="song-duration">{formatDuration(song.duration)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;
