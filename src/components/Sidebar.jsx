import React from 'react';
import { Home, Search, Library, Plus, ArrowRight, ArrowLeft, Trash2 } from 'lucide-react';

const Sidebar = ({ onHomeClick, onPlaylistClick, onSearchClick, currentView, playlists, onCreatePlaylist, onDeletePlaylist, isExpanded, onToggleExpand }) => {
  return (
    <div className="sidebar" style={{ width: isExpanded ? '420px' : '280px', transition: 'width 0.3s ease' }}>
      <div className="nav-box">
        <a href="#" className={`nav-item ${currentView === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onHomeClick(); }}>
          <Home size={24} />
          <span>Home</span>
        </a>
        <a href="#" className={`nav-item ${currentView === 'search' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onSearchClick(); }}>
          <Search size={24} />
          <span>Search</span>
        </a>
      </div>

      <div className="library-box">
        <div className="library-header">
          <div className="sidebar-header-wrapper hover-white cursor-pointer" onClick={onToggleExpand}>
            <Library size={24} />
            <span className="font-bold">Your Library</span>
          </div>
          <div className="sidebar-actions">
            <button
              className="circle-btn hover-bg-highlight bg-transparent text-subdued hover-white"
              onClick={onCreatePlaylist}
              title="Create Playlist"
            >
              <Plus size={20} />
            </button>
            <button
              className="circle-btn hover-bg-highlight bg-transparent text-subdued hover-white"
              onClick={onToggleExpand}
              title={isExpanded ? "Collapse Library" : "Expand Library"}
            >
              {isExpanded ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
            </button>
          </div>
        </div>

        <div className="filter-chips">
          <span className="chip">Playlists</span>
          <span className="chip">Artists</span>
        </div>

        <div className="library-list">
          {playlists && playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="playlist-item group"
              onClick={() => onPlaylistClick(playlist)}
            >
              <img
                src={playlist.img}
                alt={playlist.title}
                className="playlist-img"
              />
              <div className="playlist-text flex-1">
                <span className="text-base font-bold truncate hover-white">{playlist.title}</span>
                <span className="text-sm text-subdued truncate">{playlist.desc}</span>
              </div>
              <button
                className="text-subdued hover-red p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'transparent', border: 'none' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeletePlaylist(playlist);
                }}
                title="Delete Playlist"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
