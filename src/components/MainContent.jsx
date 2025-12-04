import React from 'react';
import { ChevronLeft, ChevronRight, Play, PanelLeft, User } from 'lucide-react';

const MainContent = ({ onPlaylistClick, toggleSidebar, isSidebarVisible, onBack, onForward, onLogin }) => {
    const playlists = [
        { title: "Bollywood Butter", desc: "The finest Bollywood songs to spice up your day.", img: "https://images.unsplash.com/photo-1604093882750-3ed498f3178b?w=400&h=400&fit=crop" },
        { title: "Punjabi 101", desc: "The ultimate Punjabi hits. Catch the vibe!", img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=400&h=400&fit=crop" },
        { title: "Hot Hits Hindi", desc: "Hottest Hindi music served here. Cover: Arijit Singh.", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop" },
        { title: "Tollywood Pearls", desc: "The best of Telugu cinema music.", img: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=400&h=400&fit=crop" },
        { title: "Indie India", desc: "The best of the Indian independent music scene.", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop" },
        { title: "Tamil Top 50", desc: "Weekly update of the most played tracks in Tamil.", img: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=400&h=400&fit=crop" },
    ];

    return (
        <div className="main-view" style={{ overflow: 'hidden', position: 'relative' }}>
            <div className="top-bar" style={{
                position: 'absolute',
                width: '100%',
                zIndex: 50,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%)',
                justifyContent: 'space-between',
                display: 'flex',
                alignItems: 'center',
                padding: '0 32px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <button
                        onClick={toggleSidebar}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'rgba(255, 255, 255, 0.5)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '8px',
                            borderRadius: '50%'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'white';
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
                            e.currentTarget.style.background = 'transparent';
                        }}
                        title={isSidebarVisible ? "Collapse Sidebar" : "Expand Sidebar"}
                    >
                        <PanelLeft size={24} />
                    </button>
                    <div className="nav-buttons" style={{ display: 'flex', gap: '8px' }}>
                        <button className="circle-btn" title="Go back" onClick={onBack}>
                            <ChevronLeft size={22} color="white" />
                        </button>
                        <button className="circle-btn" title="Go forward" onClick={onForward}>
                            <ChevronRight size={22} color="white" />
                        </button>
                    </div>
                    <div style={{
                        fontFamily: '"Brush Script MT", "Comic Sans MS", cursive',
                        fontSize: '36px',
                        color: '#1ed760',
                        fontWeight: 'bold',
                        letterSpacing: '1px',
                        textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                    }}>
                        Melodio
                    </div>
                </div>
                <div className="auth-buttons" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button style={{
                        background: 'rgba(0,0,0,0.7)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: 'white'
                    }} title="Profile">
                        <User size={20} />
                    </button>
                    <button className="login-btn" onClick={onLogin}>Log in</button>
                </div>
            </div>

            <div className="main-content-scroll">
                <div className="content-spacing" style={{ paddingTop: '100px' }}>
                    <div className="section-card">
                        <h2 className="section-title">Playlists</h2>
                        <div className="card-grid">
                            {playlists.map((playlist, index) => (
                                <div key={index} className="card group" onClick={() => onPlaylistClick(playlist)}>
                                    <div className="card-img-wrapper">
                                        <img src={playlist.img} alt={playlist.title} className="card-img" />
                                        <div className="play-button-overlay">
                                            <Play fill="black" size={24} className="play-icon-offset" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="card-title truncate">{playlist.title}</h3>
                                        <p className="card-desc">{playlist.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="section-card">
                        <h2 className="section-title">Focus</h2>
                        <div className="card-grid">
                            {playlists.slice().reverse().map((playlist, index) => (
                                <div key={index} className="card group" onClick={() => onPlaylistClick(playlist)}>
                                    <div className="card-img-wrapper">
                                        <img src={`https://picsum.photos/seed/${index + 50}/200`} alt={playlist.title} className="card-img" />
                                        <div className="play-button-overlay">
                                            <Play fill="black" size={24} className="play-icon-offset" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="card-title truncate">{playlist.title}</h3>
                                        <p className="card-desc">{playlist.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainContent;
