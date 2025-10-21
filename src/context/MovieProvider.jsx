import { createContext, useState } from "react";
import YouTube from "react-youtube";
import Modal from 'react-modal';
import PropTypes from 'prop-types'


const MovieContext = createContext();

const opts = {
    height: '390',
    width: '640',
    playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
    },
};

const MovieProvider = ({children}) => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [trailerKey, setTrailerKey] = useState('');

    const handleTrailer = async (movieId) => {
        setTrailerKey('');
        try {
            const url = `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`;
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
                }
            };

            const movieKey = await fetch(url, options);
            const data = await movieKey.json();
            console.log(data);
            setTrailerKey(data.results[0].key);
            setModalIsOpen(true);
        } catch (error) {
            console.log(error);
            setModalIsOpen(false);
        }
    };
    
    return(
        <MovieContext.Provider value={{handleTrailer}}>
            {children}

            <Modal isOpen={modalIsOpen} onRequestClose={() => setModalIsOpen(false)}
                style={{
                overlay: {
                    position: "fixed",
                    zIndex: 9999,
                },
                content: {
                    top: "50%",
                    left: "50%",
                    right: "auto",
                    bottom: "auto",
                    marginRight: "-50%",
                    transform: "translate(-50%, -50%)",
                },
                }}
                contentLabel="Example Modal" >
                <YouTube videoId={trailerKey} opts={opts}  />;
            </Modal>
        </MovieContext.Provider>
    )
}

MovieProvider.prototype = {
    children: PropTypes.node
}

export {MovieContext, MovieProvider}