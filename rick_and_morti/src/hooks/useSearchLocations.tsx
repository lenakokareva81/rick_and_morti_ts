import { useEffect, useState } from "react"
import axios from 'axios'
import type { location } from "../types"


export function useSearchLocations(pageNumber: number) {

    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<boolean>(false)
    const [locations, setLocations] = useState<location[] | null>(null)
    const [hasMore, setHasMore] = useState<boolean>(false)


    useEffect(() => {
        setLoading(true);
        setError(false);
        let cancel: () => void;
        axios({
            method: 'GET',
            url: `https://rickandmortyapi.com/api/location`,
            cancelToken: new axios.CancelToken((c) => cancel = c),
            params: { page: pageNumber },
        }).then((res) => {
            setLocations(prevState => {
                console.log('prevState', prevState)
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
        elements: locations,
        hasMore
    }
}