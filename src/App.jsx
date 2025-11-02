import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteOutlinedIcon from '@mui/icons-material/FavoriteOutlined';
import './App.css'

function App() {
  const [like,setLike]=useState(false)

  return (
    <>
      
     <div style={{cursor:'pointer'}}>
      {!like&&
      <div>
        <FavoriteBorderIcon onClick={()=>setLike(true)} />
      </div>
      }
      {like&&
      <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
        <FavoriteOutlinedIcon onClick={()=>setLike(false)} style={{color:'red'}}/>
          <span>+1</span>
      </div>
      
      }
      
     </div>
    </>
  )
}

export default App
