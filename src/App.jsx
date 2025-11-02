import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import './App.css'

function App() {
  const [like,setLike]=useState(false);
  const [value,setValue]=useState('')

  return (
    <>
      <div style={{display:'flex',flexDirection:'column'}}>
        <input type="text" value={value} onChange={(e)=>setValue(e.target.value)} />
        <span>Hello I am {value}</span>
      </div>
     <div style={{cursor:'pointer'}}>
      {!like&&
      <div>
        <FavoriteBorderIcon onClick={()=>setLike(true)} />
      </div>
      }
      {like&&
      <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
        <FavoriteOutlinedIcon onClick={()=>setLike(false)} style={{color:'red'}}/>
        
      </div>
      
      }
      
     </div>
    </>
  )
}

export default App
