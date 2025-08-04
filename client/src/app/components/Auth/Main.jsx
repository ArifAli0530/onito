import React , {useState} from 'react'
import Login from './Login';
import Signup from './Signup';


const Main = () => {
  const [mode,setMode]=useState("login");
  return (
    <div className='container p-3'>
      {
        mode==="login"?(<Login setMode={setMode}/>):(<Signup setMode={setMode}/>)
      }
    </div>
  )
}

export default Main
