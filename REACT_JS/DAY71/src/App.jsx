import React from 'react'
import Card from './components/Card'
import Button from './components/Button'

const App = () => {

  const users = ['Hello', "Liam", "Maya", "Noah", "Zoe", 'Sneha']

  return (
    <div className=' h-screen bg-black p-10 flex gap-3 wrap'>
      {users.map(function(elem){
        return <Card user={elem} />
      } )}
    </div>
  )
}

export default App
