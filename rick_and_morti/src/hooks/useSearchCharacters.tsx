import { useEffect, useState } from "react"
import axios from 'axios'

export function useSearchCharacters(pageNumber: number) {

    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<boolean>(false)
    const [characters, setCharacters] = useState(null)
    const [hasMore, setHasMore] = useState<boolean>(false)




    useEffect(() => {
        setLoading(true);
        setError(false);
        let cancel: () => void;
        axios({
            method: 'GET',
            url: `https://rickandmortyapi.com/api/${categoryname}?page=${pageNumber}`,
            cancelToken: new axios.CancelToken((c) => cancel = c),
            params: { p: pageNumber },
        }).then((res) => {
            setCharacters(prevState => {

                return [...new Set([...prevState, ...res.data.results])]
            })
            setLoading(false)

            setHasMore(res.data.info.next === null)
        }).catch(e => {
            if (axios.isCancel(e)) {
                return;
            }
            setError(false)
            console.error(e)
        })



        return () => cancel()

    }, [pageNumber])

    return {
        loading,
        error,
        characters,
        hasMore

    }
}