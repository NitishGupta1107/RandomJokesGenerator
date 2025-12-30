import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import axios from 'axios'

function App() {

  const[setup,setSetup] = useState(null);
  const[punchline,setPunchline] = useState(null);
  const[istrue,setisTrue] = useState(false);
  const[showpunchline,setShowpunchline] = useState(false);

  const timeoutRef = useRef(null);
  const handleJokes = async() => {

  try {

    if(timeoutRef.current){
      clearTimeout(timeoutRef.current)
    }

    setShowpunchline(false);
    setisTrue(true);
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    console.log(response);
    setSetup(response.data.setup);
  timeoutRef.current =   setTimeout(() => {
       setPunchline(response.data.punchline);
       setShowpunchline(true);
    }, 1000);
   
    
  } catch (error) {
    console.log("Error during fetching the data",error.message);
  }
  

  }
  return (
   <div className='min-h-screen py-4 flex justify-center bg-red-400 '>
    <div className='bg-blue-100 border border-gray-400 shadow-2xl mx-auto my-4 max-h-[500px] w-full max-w-md rounded-lg'>
      <div className='p-4 sm:p-6 md:p-10
 space-y-2'>
    <h1 className='font-bold text-lg sm:text-xl md:text-2xl'>Random Jokes Generator</h1>
    <p className='text-base sm:text-lg'>What did the calculator say to the student?</p>
    <p className='text-base sm:text-lg'>You can count on me.</p>
    <div className='flex justify-center items-center my-6'>
    <button onClick={handleJokes} className='text-center text-lg bg-blue-500 py-2 px-2 border-none rounded-full hover:cursor-pointer hover:bg-blue-600'>Get a Joke</button>
    </div>
    {
      istrue && <div className='space-y-2'>
     
     <p className='text-lg'>{setup}</p>
      {
        showpunchline && (
          <p className='text-lg'>{punchline}</p>
        )
      }
      </div>
    }


      </div>
    </div>
    
   </div>
  )
}

export default App
