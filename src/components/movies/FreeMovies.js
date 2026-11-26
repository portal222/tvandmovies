import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieActor from "./MovieActor";
import fallback from "../../../public/img/fallback.png"

const FreeMovies = () => {

    const [movies, setMovies] = useState([]);
    const [photo, setPhoto] = useState([]);
    const [error, setError] = useState(null);
    const [style, setStyle] = useState("largeImg");
    const [activeImage, setActiveImage] = useState(null);



    const handleImageClick = (url) => {
        setActiveImage(url);
    };


  

// const options = async () =>{
//   method: 'GET',
//   url: 'https://imdb.iamidiotareyoutoo.com/search',
//   params: {
//     v: '1'
//   }
// }

// try {
//   const response = await axios.get(url)
//   console.log(data)
// } catch (error) {
//   console.error(error)
// }










    useEffect(() => {
        getMovie();
    }, []);

    const getMovie = async () => {
        // const url = `https://api.breakingbadquotes.xyz/v1/quotes`
        const url = `https://supernatural-api.onrender.com/quotes/random`
        // const url = `https://api.jikan.moe/v4/anime`
        // const url = `https://api.breakingbadquotes.xyz/v1/quotes`
// const url = `https://gowatchit.docs.apiary.io`
        try {
            const response = await axios.get(url);
            const data = response.data

            setMovies(data);

        } catch (err) {
            setError(err);

        }
    };

    return (
        <>
            <div className="character-grid">
                {movies.main?.castV2?.[0]?.credits.map((char, idx) => {
                    const imgUrl = char?.name?.primaryImage?.url;
                    return (
                        <div key={idx} className="character-item">
                            <img
                                src={imgUrl || fallback}
                                alt={"no picture" || "unknown"}
                                className="avatar-img"
                                onClick={() => imgUrl && handleImageClick(imgUrl)}
                                onError={(e) => {
                                    if (!e.target.src.includes(fallback)) {
                                        e.target.src = fallback;
                                    }
                                }}
                            />
                            <div>
                                <MovieActor actor={char.name.nameText?.text} />
                                {char.creditedRoles.edges?.[0]?.node.characters.edges?.[0]?.node.name && (
                                    <p> as {char.creditedRoles.edges?.[0]?.node.characters.edges?.[0]?.node.name}</p>
                                )}
                                {char.creditedRoles.edges?.[0]?.node.characters.edges?.[1]?.node.name && (
                                    <p> aka {char.creditedRoles.edges?.[0]?.node.characters.edges?.[1]?.node.name}</p>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
            {activeImage && (
                <div className="lightbox" onClick={() => setActiveImage(null)}>
                    <img src={activeImage} alt="" className="lightbox-img" />
                </div>
            )}
        </>
    )
}
export default FreeMovies;




