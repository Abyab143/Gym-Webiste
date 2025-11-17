import React from 'react'

function Navbar() {
  return (
    <div style={{backgroundColor:'yellow',color:'black',padding:'10px',}}>
     <h2>Logo</h2>
     <ul>
      <li>
        Home 
        Explore 
        About
      </li>
     </ul>
     <button style={{background:'red',color:'black',padding:'20px' ,borderRadius:'20px'}}>Sign</button>
     <button>Login</button>
    </div>
  )
}

export default Navbar
