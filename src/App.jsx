import React from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import Player from './components/Player';
import PlaylistDetails from './components/PlaylistDetails';
import Search from './components/Search';
import Login from './components/Login';

import ConfirmModal from './components/ConfirmModal';

function App() {
  const [currentView, setCurrentView] = React.useState('home');
  const [selectedPlaylist, setSelectedPlaylist] = React.useState(null);
  const [currentSong, setCurrentSong] = React.useState(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [volume, setVolume] = React.useState(1);
  const audioRef = React.useRef(new Audio());

  const [myPlaylists, setMyPlaylists] = React.useState([
    { id: 1, title: "My Playlist #1", desc: "Playlist • User", img: "https://picsum.photos/seed/100/50" }
  ]);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [playlistToDelete, setPlaylistToDelete] = React.useState(null);
  const [isSidebarVisible, setIsSidebarVisible] = React.useState(true);
  const [isLibraryExpanded, setIsLibraryExpanded] = React.useState(false);

  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  const toggleLibraryExpanded = () => {
    setIsLibraryExpanded(!isLibraryExpanded);
  };

  const [history, setHistory] = React.useState([{ view: 'home', playlist: null }]);
  const [historyIndex, setHistoryIndex] = React.useState(0);

  const handleNavigate = (view, playlist = null) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ view, playlist });
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentView(view);
    setSelectedPlaylist(playlist);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      const state = history[newIndex];
      setCurrentView(state.view);
      setSelectedPlaylist(state.playlist);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      const state = history[newIndex];
      setCurrentView(state.view);
      setSelectedPlaylist(state.playlist);
    }
  };

  const handleCreatePlaylist = () => {
    const newId = myPlaylists.length + 1;
    const newPlaylist = {
      id: newId,
      title: `My Playlist #${newId}`,
      desc: "Playlist • User",
      img: `https://picsum.photos/seed/${100 + newId}/50`
    };
    setMyPlaylists([...myPlaylists, newPlaylist]);
  };

  const handleDeleteClick = (playlist) => {
    setPlaylistToDelete(playlist);
    setIsDeleteModalOpen(true);
  };

  const confirmDeletePlaylist = () => {
    if (playlistToDelete) {
      setMyPlaylists(myPlaylists.filter(p => p.id !== playlistToDelete.id));
      if (selectedPlaylist?.id === playlistToDelete.id) {
        handleNavigate('home');
      }
    }
    setIsDeleteModalOpen(false);
    setPlaylistToDelete(null);
  };

  const handlePlaylistClick = (playlist) => {
    handleNavigate('playlist', playlist);
  };

  const handleHomeClick = () => {
    handleNavigate('home');
  };

  const handleSearchClick = () => {
    handleNavigate('search');
  };

  const [queue, setQueue] = React.useState([]);
  const [isShuffling, setIsShuffling] = React.useState(false);
  const [repeatMode, setRepeatMode] = React.useState('off'); // 'off', 'all', 'one'

  const handleSongPlay = (song, songList = []) => {
    if (currentSong?.id === song.id) {
      togglePlay();
    } else {
      if (songList.length > 0) {
        setQueue(songList);
      }
      setCurrentSong(song);
      setIsPlaying(true);
      audioRef.current.src = song.url;
      audioRef.current.play().catch(e => console.error("Error playing audio:", e));
    }
  };

  const handleNext = () => {
    if (!currentSong || queue.length === 0) return;

    let nextIndex;
    const currentIndex = queue.findIndex(s => s.id === currentSong.id);

    if (isShuffling) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }

    // If repeat is off and we reached the end, stop
    if (repeatMode === 'off' && !isShuffling && currentIndex === queue.length - 1) {
      setIsPlaying(false);
      return;
    }

    const nextSong = queue[nextIndex];
    setCurrentSong(nextSong);
    setIsPlaying(true);
    audioRef.current.src = nextSong.url;
    audioRef.current.play().catch(e => console.error("Error playing audio:", e));
  };

  const handlePrevious = () => {
    if (!currentSong || queue.length === 0) return;

    // If more than 3 seconds in, restart song
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }

    const currentIndex = queue.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;

    const prevSong = queue[prevIndex];
    setCurrentSong(prevSong);
    setIsPlaying(true);
    audioRef.current.src = prevSong.url;
    audioRef.current.play().catch(e => console.error("Error playing audio:", e));
  };

  const toggleShuffle = () => {
    setIsShuffling(!isShuffling);
  };

  const toggleRepeat = () => {
    setRepeatMode(prev => prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off');
  };

  const togglePlay = () => {
    if (currentSong) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (newVolume) => {
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      setVolume(newVolume);
    }
  };

  React.useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        handleNext();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentSong, queue, isShuffling, repeatMode]); // Dependencies needed for handleNext logic inside onEnded

  const handleLoginSuccess = () => {
    handleNavigate('home');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return <Login onBack={handleBack} onLoginSuccess={handleLoginSuccess} />;
      case 'playlist':
        return (
          <PlaylistDetails
            playlist={selectedPlaylist}
            onBack={handleBack}
            onForward={handleForward}
            onSongPlay={(song, list) => handleSongPlay(song, list)}
            currentSong={currentSong}
            isPlaying={isPlaying}
            toggleSidebar={toggleSidebar}
            isSidebarVisible={isSidebarVisible}
          />
        );
      case 'search':
        return (
          <Search
            onSongPlay={(song, list) => handleSongPlay(song, list)}
            currentSong={currentSong}
            isPlaying={isPlaying}
            toggleSidebar={toggleSidebar}
            isSidebarVisible={isSidebarVisible}
            onBack={handleBack}
            onForward={handleForward}
          />
        );
      case 'home':
      default:
        return (
          <MainContent
            onPlaylistClick={handlePlaylistClick}
            toggleSidebar={toggleSidebar}
            isSidebarVisible={isSidebarVisible}
            onBack={handleBack}
            onForward={handleForward}
            onLogin={() => handleNavigate('login')}
          />
        );
    }
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        {isSidebarVisible && (
          <Sidebar
            onHomeClick={() => {
              setCurrentView('home');
              setSelectedPlaylist(null);
            }}
            onSearchClick={() => setCurrentView('search')}
            onPlaylistClick={handlePlaylistClick}
            currentView={currentView}
            playlists={myPlaylists}
            onCreatePlaylist={handleCreatePlaylist}
            onDeletePlaylist={handleDeleteClick}
            isExpanded={isLibraryExpanded}
            onToggleExpand={toggleLibraryExpanded}
          />
        )}
        {renderContent(toggleSidebar, isSidebarVisible)}
      </div>
      <Player
        currentSong={currentSong}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onShuffle={toggleShuffle}
        onRepeat={toggleRepeat}
        isShuffling={isShuffling}
        repeatMode={repeatMode}
      />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete from Library?"
        message={`This will delete ${playlistToDelete?.title} from Your Library.`}
        onConfirm={confirmDeletePlaylist}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
}

export default App;
