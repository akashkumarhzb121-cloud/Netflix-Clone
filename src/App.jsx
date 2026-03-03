import React, { useState, useEffect, useRef } from 'react';
import { Play, Info, Bell, Search, ChevronDown, ChevronLeft, ChevronRight, Menu, X, Plus, ThumbsUp } from 'lucide-react';

// --- Mock Data ---

const MOCK_MOVIES = [
  { id: 1, title: "Stranger Things", match: "98% Match", duration: "3 Seasons", genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=crop", description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl." },
  { id: 2, title: "The Dark Knight", match: "99% Match", duration: "2h 32m", genre: "Action", image: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=800&auto=format&fit=crop", description: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and DA Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets." },
  { id: 3, title: "Inception", match: "97% Match", duration: "2h 28m", genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=800&auto=format&fit=crop", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O." },
  { id: 4, title: "Interstellar", match: "96% Match", duration: "2h 49m", genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { id: 5, title: "The Matrix", match: "95% Match", duration: "2h 16m", genre: "Action", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop", description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers." },
  { id: 6, title: "Avengers: Endgame", match: "99% Match", duration: "3h 2m", genre: "Action", image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop", description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions." },
  { id: 7, title: "Breaking Bad", match: "99% Match", duration: "5 Seasons", genre: "Drama", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop", description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future." },
  { id: 8, title: "The Witcher", match: "94% Match", duration: "2 Seasons", genre: "Fantasy", image: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=800&auto=format&fit=crop", description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts." },
  { id: 9, title: "Cyberpunk: Edgerunners", match: "98% Match", duration: "1 Season", genre: "Anime", image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?q=80&w=800&auto=format&fit=crop", description: "A street kid tries to survive in a technology and body modification-obsessed city of the future. Having everything to lose, he chooses to stay alive by becoming an edgerunner." },
  { id: 10, title: "Dune", match: "95% Match", duration: "2h 35m", genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop", description: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe." },
];

const CATEGORIES = [
  { title: "Trending Now", data: MOCK_MOVIES },
  { title: "Top Rated for You", data: [...MOCK_MOVIES].reverse() },
  { title: "Action Thrillers", data: MOCK_MOVIES.filter(m => m.genre === "Action" || m.genre === "Sci-Fi") },
  { title: "New Releases", data: [...MOCK_MOVIES].sort(() => Math.random() - 0.5).slice(0, 8) },
  { title: "Watch It Again", data: MOCK_MOVIES.slice(0, 5) },
];

const FEATURED_MOVIE = {
  title: "Stranger Things",
  description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
  image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1600&auto=format&fit=crop",
  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Stranger_Things_logo.png/640px-Stranger_Things_logo.png"
};

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <div className="text-[#E50914] text-2xl md:text-3xl font-bold tracking-tighter cursor-pointer">NETFLIX</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-5 text-sm font-light text-gray-300">
            <span className="text-white font-bold cursor-pointer hover:text-gray-300 transition">Home</span>
            <span className="cursor-pointer hover:text-gray-300 transition">TV Shows</span>
            <span className="cursor-pointer hover:text-gray-300 transition">Movies</span>
            <span className="cursor-pointer hover:text-gray-300 transition">New & Popular</span>
            <span className="cursor-pointer hover:text-gray-300 transition">My List</span>
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4 md:gap-6 text-white">
          <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          <span className="hidden md:block text-sm cursor-pointer hover:text-gray-300">Kids</span>
          <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-xs">USER</span>
            </div>
            <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition duration-300" />
          </div>
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-[#141414] border-t border-gray-800 flex flex-col items-center py-4 space-y-4 text-gray-300 text-sm animate-fade-in">
           <span className="text-white font-bold cursor-pointer">Home</span>
            <span className="cursor-pointer">TV Shows</span>
            <span className="cursor-pointer">Movies</span>
            <span className="cursor-pointer">New & Popular</span>
            <span className="cursor-pointer">My List</span>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative h-[56.25vw] min-h-[600px] w-full text-white">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full">
        <img 
          src={FEATURED_MOVIE.image} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/80 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#141414] to-transparent"></div>
      </div>

      {/* Content */}
      <div className="absolute top-[25%] md:top-[30%] left-4 md:left-12 max-w-xl space-y-4">
        {/* Title / Logo */}
        <h1 className="text-5xl md:text-7xl font-black drop-shadow-lg tracking-tighter text-red-600 mb-4">
          {FEATURED_MOVIE.title.toUpperCase()}
        </h1>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-[#E50914] text-white text-xs font-bold px-2 py-1 rounded-sm">TOP 10</div>
          <span className="font-bold text-lg drop-shadow-md">#1 in TV Shows Today</span>
        </div>

        <p className="text-base md:text-lg drop-shadow-md text-gray-100 line-clamp-3 md:line-clamp-none font-medium">
          {FEATURED_MOVIE.description}
        </p>
        
        <div className="flex items-center gap-3 pt-4">
          <button className="flex items-center gap-2 bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded font-bold hover:bg-opacity-80 transition duration-200">
            <Play className="fill-black w-5 h-5 md:w-6 md:h-6" /> Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/70 text-white px-6 md:px-8 py-2 md:py-3 rounded font-bold hover:bg-gray-500/50 transition duration-200">
            <Info className="w-5 h-5 md:w-6 md:h-6" /> More Info
          </button>
        </div>
      </div>
    </div>
  );
};

const MovieCard = ({ movie, onSelect }) => {
  return (
    <div 
      className="group/card relative min-w-[180px] md:min-w-[260px] h-28 md:h-40 cursor-pointer transition-all duration-300"
      onClick={() => onSelect(movie)}
    >
      {/* Default Image */}
      <img
        src={movie.image}
        alt={movie.title}
        className="rounded-md object-cover w-full h-full shadow-lg group-hover/card:opacity-0 transition-opacity duration-300"
      />

      {/* Hover State Card */}
      <div className="absolute top-0 left-0 w-full invisible group-hover/card:visible group-hover/card:scale-110 group-hover/card:-translate-y-6 group-hover/card:z-50 transition-all duration-300 bg-[#181818] rounded-md shadow-xl overflow-hidden">
        <div className="relative h-28 md:h-40 w-full">
          <img
            src={movie.image}
            alt={movie.title}
            className="object-cover w-full h-full"
          />
        </div>
        
        <div className="p-3 space-y-2">
          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition">
                <Play className="w-4 h-4 fill-black text-black" />
              </button>
              <button className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-gray-300 hover:text-white transition">
                <Plus className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-gray-300 hover:text-white transition">
                <ThumbsUp className="w-4 h-4" />
              </button>
            </div>
            <button className="w-8 h-8 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-gray-300 hover:text-white transition ml-auto">
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Metadata */}
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
            <span className="text-green-400">{movie.match}</span>
            <span className="border border-gray-500 px-1 rounded-[2px] text-[10px]">HD</span>
            <span>{movie.duration}</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-1 text-xs text-white">
            <span className="after:content-['•'] after:ml-1 after:text-gray-500 last:after:content-none">{movie.genre}</span>
            <span className="after:content-['•'] after:ml-1 after:text-gray-500 last:after:content-none">Exciting</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const MovieRow = ({ title, movies, onSelectMovie }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleClick = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-0.5 md:space-y-2 mb-4 px-4 md:px-12 group">
      <h2 className="w-56 cursor-pointer text-sm font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-xl">
        {title}
      </h2>
      
      <div className="relative group/row">
        {/* Left Arrow */}
        <div 
          className={`absolute top-0 bottom-0 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover/row:opacity-100 ${!isMoved ? 'hidden' : ''}`}
          onClick={() => handleClick("left")}
        >
          <ChevronLeft className="h-9 w-9 text-white bg-black/50 rounded-full p-1" />
        </div>

        {/* Row Container */}
        <div 
          ref={rowRef}
          className="flex items-center space-x-2.5 overflow-x-scroll scrollbar-hide md:space-x-3.5 py-12 px-2"
        >
          {movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onSelect={onSelectMovie} 
            />
          ))}
        </div>

        {/* Right Arrow */}
        <div 
          className="absolute top-0 bottom-0 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover/row:opacity-100"
          onClick={() => handleClick("right")}
        >
          <ChevronRight className="h-9 w-9 text-white bg-black/50 rounded-full p-1" />
        </div>
      </div>
    </div>
  );
};

const Modal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#181818] rounded-lg shadow-2xl overflow-hidden animate-scale-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#181818] rounded-full flex items-center justify-center hover:bg-[#2a2a2a] transition"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Hero Image */}
        <div className="relative h-96 w-full">
          <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
          
          <div className="absolute bottom-10 left-10 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">{movie.title}</h2>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-8 py-2 rounded font-bold hover:bg-opacity-80 transition">
                <Play className="fill-black w-6 h-6" /> Play
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-gray-300 hover:text-white transition">
                <Plus className="w-6 h-6" />
              </button>
              <button className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white text-gray-300 hover:text-white transition">
                <ThumbsUp className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-10 grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 text-white">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-lg">
              <span className="text-green-400 font-bold">{movie.match}</span>
              <span className="text-gray-400">{movie.duration}</span>
              <span className="border border-gray-500 px-2 text-sm rounded">HD</span>
            </div>
            <p className="text-lg leading-relaxed text-gray-300">{movie.description || "No description available."}</p>
          </div>
          <div className="space-y-4 text-sm text-gray-400">
            <div><span className="text-gray-500">Cast:</span> Mock Actor, Mock Actress, Another Star</div>
            <div><span className="text-gray-500">Genres:</span> {movie.genre}, Exciting, Suspenseful</div>
            <div><span className="text-gray-500">This show is:</span> Gritty, Dark</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="flex flex-col gap-6 py-12 px-4 md:px-12 bg-[#141414] text-gray-500 text-sm">
      <div className="flex gap-4">
        <span className="hover:underline cursor-pointer">Facebook</span>
        <span className="hover:underline cursor-pointer">Instagram</span>
        <span className="hover:underline cursor-pointer">Twitter</span>
        <span className="hover:underline cursor-pointer">YouTube</span>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <span className="hover:underline cursor-pointer">Audio Description</span>
        <span className="hover:underline cursor-pointer">Help Center</span>
        <span className="hover:underline cursor-pointer">Gift Cards</span>
        <span className="hover:underline cursor-pointer">Media Center</span>
        <span className="hover:underline cursor-pointer">Investor Relations</span>
        <span className="hover:underline cursor-pointer">Jobs</span>
        <span className="hover:underline cursor-pointer">Terms of Use</span>
        <span className="hover:underline cursor-pointer">Privacy</span>
        <span className="hover:underline cursor-pointer">Legal Notices</span>
        <span className="hover:underline cursor-pointer">Cookie Preferences</span>
        <span className="hover:underline cursor-pointer">Corporate Information</span>
        <span className="hover:underline cursor-pointer">Contact Us</span>
      </div>

      <button className="border border-gray-500 px-4 py-1 hover:text-white w-fit">
        Service Code
      </button>

      <div className="text-[11px]">
        &copy; 2024 Netflix Clone Inc.
      </div>
    </footer>
  );
};

const App = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#141414] text-white overflow-x-hidden font-sans">
      <Navbar />
      <Hero />
      
      <div className="flex flex-col gap-2 pb-20 -mt-20 md:-mt-32 relative z-10">
        {CATEGORIES.map((category, index) => (
          <MovieRow 
            key={index} 
            title={category.title} 
            movies={category.data} 
            onSelectMovie={setSelectedMovie}
          />
        ))}
      </div>

      {selectedMovie && <Modal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />}

      <Footer />
    </div>
  );
};

export default App;