import React from 'react';
import {
    Play, Pause, SkipBack, SkipForward, Shuffle, Repeat,
    Mic2, LayoutList, MonitorSpeaker, Volume2, Maximize2, Heart
} from 'lucide-react';

const Player = ({
    currentSong, isPlaying, onTogglePlay, currentTime, duration, volume, onSeek, onVolumeChange,
    onNext, onPrevious, onShuffle, onRepeat, isShuffling, repeatMode
}) => {
    const formatTime = (time) => {
        if (!time) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const handleSeekClick = (e) => {
        const bar = e.currentTarget;
        const rect = bar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        onSeek(percent * duration);
    };

    const handleVolumeClick = (e) => {
        const bar = e.currentTarget;
        const rect = bar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        const newVolume = Math.max(0, Math.min(1, percent));
        onVolumeChange(newVolume);
    };

    return (
        <div className="player-footer">
            <div className="now-playing">
                <img
                    src={currentSong ? currentSong.img : "https://picsum.photos/seed/current/56"}
                    alt="Album Art"
                    className="album-art"
                    style={{ width: '56px', height: '56px', borderRadius: '4px', marginRight: '14px', objectFit: 'cover' }}
                />
                <div className="track-info">
                    <span className="text-sm font-bold hover:underline cursor-pointer block">{currentSong ? currentSong.title : "Song Name"}</span>
                    <span className="text-xs text-subdued hover:underline cursor-pointer hover:text-white block">{currentSong ? currentSong.artist : "Artist Name"}</span>
                </div>
                <button className="control-btn hover:text-white ml-4">
                    <Heart size={16} />
                </button>
            </div>

            <div className="player-controls">
                <div className="controls-wrapper flex items-center justify-center gap-4 mb-2">
                    <button
                        className={`control-btn ${isShuffling ? 'text-[#1ed760]' : 'text-subdued hover:text-white'}`}
                        onClick={onShuffle}
                        title="Enable Shuffle"
                    >
                        <Shuffle size={16} />
                    </button>
                    <button className="control-btn text-subdued hover:text-white" onClick={onPrevious}>
                        <SkipBack size={20} fill="currentColor" />
                    </button>
                    <button className="play-pause-btn hover:scale-105 transition-transform" onClick={onTogglePlay}>
                        {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="play-icon-offset" />}
                    </button>
                    <button className="control-btn text-subdued hover:text-white" onClick={onNext}>
                        <SkipForward size={20} fill="currentColor" />
                    </button>
                    <button
                        className={`control-btn ${repeatMode !== 'off' ? 'text-[#1ed760]' : 'text-subdued hover:text-white'}`}
                        onClick={onRepeat}
                        title={`Repeat: ${repeatMode}`}
                    >
                        <Repeat size={16} />
                        {repeatMode === 'one' && <span className="absolute text-[8px] font-bold top-2 right-2">1</span>}
                    </button>
                </div>
                <div className="progress-bar-container">
                    <span className="text-xs text-subdued w-10 text-right">{formatTime(currentTime)}</span>
                    <div className="progress-bar group" onClick={handleSeekClick}>
                        <div
                            className="progress-fill group-hover:bg-[#1ed760]"
                            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                        ></div>
                    </div>
                    <span className="text-xs text-subdued w-10">{formatTime(duration)}</span>
                </div>
            </div>

            <div className="volume-controls">
                <div className="volume-wrapper">
                    <button className="control-btn" onClick={() => onVolumeChange(volume === 0 ? 1 : 0)}>
                        <Volume2 size={16} />
                    </button>
                    <div className="volume-bar group" onClick={handleVolumeClick}>
                        <div
                            className="progress-fill group-hover:bg-[#1ed760]"
                            style={{ width: `${volume * 100}%` }}
                        ></div>
                    </div>
                </div>
                <button className="control-btn">
                    <Maximize2 size={16} />
                </button>
            </div>
        </div>
    );
};

export default Player;
