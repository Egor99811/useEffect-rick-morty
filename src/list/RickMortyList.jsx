import './RickMortyList.css'
import { useEffect, useRef, useState } from 'react';

export function RickMortyList({list}) {
    const listRef = useRef(null);
    const [page, setPage] = useState(0);
    const [listSize, setListSize] = useState(10);
    const [choseItem, setChoseItem] = useState(null);

    useEffect(() => {
        const listener = (e) => setChoseItem(e.target.id);
        listRef.current?.addEventListener('click', listener);
        return () => listRef.current?.removeEventListener('click', listener);
    }, [])

    const handleBackButton = () => page > 0 && setPage(page - 1);
    const handleNextButton = () =>{
        if( Math.ceil(list.length / listSize) !== page + 1 && list.length > 0)
            setPage(page + 1);
    };

    return (
        <>
            <div>
                <button onClick={handleBackButton}>Previous</button>
                {page + 1} of {Math.ceil(list.length / listSize)}
                <button onClick={handleNextButton}>Next</button>
            </div>
            <ul ref={listRef} className='list'>
                {list.slice(page * listSize, page * listSize + listSize).map(item => {
                    return <li className='list__item' id={item.id} key={item.id}>
                        <img id={item.id} src={item.image} alt={item.name} className='img'/>
                        {item.name}
                    </li>
                })}
            </ul>
            <div>
                {choseItem && JSON.stringify(list.find(item => item.id == choseItem))}
            </div>
        </>
    );
}