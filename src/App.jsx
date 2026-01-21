import React from 'react'
import socketIO from 'socket.io-client'
import {BrowserRouter as Router } from 'react-router-dom'


const ENDPOINT="http://localhost:4500"
const socket=socketIO(ENDPOINT,{transports:['websocket']})

function App() {

  socket.on('connect',()=>{

  })
  return (
    <div>
      <h1>working</h1>
    </div>
  )
}

export default App

ye sab apne terminal mai paste kr

git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/ankitadubey323/socketioChatapp.git
git push -u origin main
chl chl apni mummy ko mt sikh