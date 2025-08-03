import { styled, alpha } from '@mui/material/styles';
import { useState } from 'react';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import './weather.css'
import Temperature from './Temperature'
import axios from 'axios';
import SearchSharpIcon from '@mui/icons-material/SearchSharp';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

export default function SearchBar() { 
  const [searchValue, setSearchValue] = useState("");
  const [tempData, setTempData] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  let handlingInput = (e) => {
    e.preventDefault();
    setSearchValue(e.target.value);
  }

  let Output = async () =>{
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    if(searchValue === "") {
      setMessage("Please enter a city name");
    }
    else if(searchValue.length < 3 || searchValue.length > 20) {
      setMessage("City name must be at least 3 characters long");
    } else {
      setMessage("");
      setLoading(true);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchValue}&appid=5c943489ecf8907bb8a2f5a01b500afc&units=metric`;
      const header = { headers: { Accept: "application/json"}};
      try{
        let res = await axios.get(url,header);
        setTempData(res.data);
        setLoading(false);
        console.log(res.data);
      }
      catch (error) {
        console.error("Error fetching weather data:", error);
        setMessage("Failed to fetch weather data. Please try again.");
      }
      setSearchValue("");
    }
  }
  return (
    <div className='card'>
      <div className='search'>
        {message && <p style={{color:"red"}}>{message}</p>}
        <div className='search-bar'>
          <Search className='search-symbol'>
            <StyledInputBase
              placeholder="Search City..."
              inputProps={{ 'aria-label': 'search', backgroundColor:'blue' }}
              onChange={handlingInput}
              value={searchValue}
            />
          <Button onClick={Output}><SearchSharpIcon style={{color:"white"}}/></Button>
          </Search>
        </div>
      </div>
      <div className='temperature'>
        {loading ? <div className='loader'></div>:<Temperature tempData={tempData}/>}
      </div>
    </div>
  );
}
