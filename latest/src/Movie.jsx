import React, {useState} from 'react'
const Movie = () => {

  const [query, setQuery]= useState("");
  const [movies, setMovies]=useState([]);
  const [lodding, setLodding]=useState(false);
  const [error, setError]=useState('');
  
  const url=
   `https://www.omdbapi.com/?s=${query}&apikey=4b7c8f25`
  const SearchMovies=async ()=>{
    //console.log(query)
    if(!query) return;
    setLodding(true);
    setError("");
    try{
      const res = await fetch(url);
      const data = await res.json();
      
     
     if(data.Search){
      //console.log(data.Search[0])
      setMovies(data.Search);
      setLodding(false);
     }else{
     setMovies([]);
     setError('no movies found');
     setLodding(false);
     }
     
    }
    catch(error) {
      setError('something wents wrong');
      setLodding(false);
      console.error(err);

  }
};
  return (
    <div className="app-container">
        <div className='app-content'>
            <h1 className='app-title'>🎬 Movie Search</h1>
            <div className='search-bar'>
                <input type="text" 
                placeholder='search for a moive...'
                className='search-input'
                onChange={(e)=>setQuery(e.target.value)}
                />
                <button className='search-button' onClick={SearchMovies}>Search</button>
            </div>

            {lodding && <p className='lodding-text'>Lodding...</p>}
            {error && <p className='error-text'>{error}</p>}
            <div className="movies-grid">
              {movies.map((movie)=>(
                  <div key={movie.imdbID}className="moives-card">
                    <img 
                    src={movie.Poster !=="NA" ? movie.Poster:"/default-poster.jpg" }
                     alt="{movie.Title}"
                    className='movie-Poster' />

                    <h3 className='movie-Title'>{movie.Title}</h3>
                    <p className='moive-Year'>{movie.Year}</p>
                    </div>

                ))
               }
            </div>
            
        </div>
    
    </div>
  );
};

export default Movie;
