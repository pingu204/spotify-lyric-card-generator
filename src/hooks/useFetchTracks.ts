import { useEffect, useRef, useState } from "react";

export interface Info {
    image: string
    name: string;
    artist: string;
}

interface ItunesTrack {
    trackName: string;
    artistName: string;
    artworkUrl60: string;
}

export function useFetchTracks() {
    const [query, setQuery] = useState<string>("")
    const [chosenIdx, setChosenIdx] = useState<number | null>(null)
    const [tracks, setTracks] = useState<Info[]>([])

    const timerRef = useRef<ReturnType<typeof setTimeout>>(null)

    const fetchTracks = async () => {
        const response = await fetch(`https://itunes.apple.com/search?term=${query}&entity=song&limit=10`)
        // const response = await fetch(`https://ws.audioscrobbler.com/2.0/?method=track.search&track=${query}&api_key=${API_KEY}&format=json&limit=15`)

        if (response.ok) {
            const data = await response.json()
            const results = data?.results
            const fetchedTracks = results.map((result: ItunesTrack) =>
                ({
                    name: result.trackName,
                    artist: result.artistName,
                    image: result.artworkUrl60,
                })
            )

            setTracks(fetchedTracks)
            return data
            // const results = data?.results?.trackmatches?.track
            // const tracksWithImages = await Promise.all(
            //     results.map(async (track: Info) => ({
            //         ...track,
            //         image: await fetchCoverArt(track.artist, track.name),
            //     }))
            // )

            // setTracks(tracksWithImages.filter((track) => track.image?.[1]?.["#text"]))
            // // setTracks(data?.results?.trackmatches?.track)
            // // return data
        }

        return null
    }

    useEffect(() => {
        if (timerRef.current)
            clearTimeout(timerRef.current)

        timerRef.current = setTimeout(() => {
            setTracks([])
            if (query != "") {
                setChosenIdx(null)
                fetchTracks()
            }
        }, 500)
    }, [query])

    return { query, setQuery, fetchTracks, tracks, chosenIdx, setChosenIdx }
}