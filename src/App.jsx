import { useEffect, useState } from 'react'
import './App.css'
import { RickMortyList } from './list/RickMortyList'

function debounce(callback, delay) {
  let timeoutId; 

  return function(...args) { 
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(args), delay);
  };
}

function App() {
  const [name, setName] = useState('');
  const [list, setList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacter = () => fetch(`https://rickandmortyapi.com/api/character/?name=${name}`)
      .then(response => {
        if (!response.ok) {
          setError(response.status);
          setIsLoading(false);
          throw new Error(response.status);
        }
        
        return response.json();
      })
      .then(data => {
        setError(null);
        setIsLoading(false);
        setList(data.results);
      })
      .catch(error => console.error(error));

    const debouncedFetch = debounce(fetchCharacter, 400);
    debouncedFetch();
  }, [name])

  return (
    <>
      <h5>Find Rick & Morty</h5>
      <input value={name} onChange={(e) => setName(e.target.value)}/>
      {isLoading && <p>Loading...</p>}
      {error !== null ? (error === 404 ? <p>Результат не найден</p> : <p>{error}</p>) : <RickMortyList list={list} />}
    </>
  )
}

export default App
