import PropTypes from "prop-types"
import { useState } from "react"
const Header = ({onSearch}) => {
  const [textSearch, SetTextSearch] = useState('');

  return (
    <div className="p-4 bg-black flex items-center justify-between">
        <div className="flex items-center space-x-4">
            <h1 className="text-[30px] text-red-700 uppercase font-bold">Movie</h1>
            <nav className="flex items-center space-x-4">
                <a href="#" className="text-white hover:text-red-700">Home</a>
                <a href="#" className="text-white hover:text-red-700">Movies</a>
                <a href="#" className="text-white hover:text-red-700">TV Shows</a>
                <a href="#" className="text-white hover:text-red-700">My List</a>
            </nav>
        </div>

        <div className="flex items-center space-x-4">
            <input type="text" placeholder="Search" className="p-2 text-black bg-white rounded-xs"
                value={textSearch}
                onChange={e => SetTextSearch(e.target.value)}
            />
            <button className="text-white p-2 bg-red-700  rounded-2xl cursor-pointer"
              onClick={() => onSearch(textSearch)}
            >Search</button>
        </div>

    </div>
  )
}

Header.propTypes = {
  onSearch: PropTypes.func
}

export default Header