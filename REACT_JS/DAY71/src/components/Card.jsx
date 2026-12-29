import React from 'react'
import Button from './Button';

const Card = (props) => {

  console.log(props.user);
  

    // const age = 10
    // const user = 'sarthak'
    // const arr = [10, 20, 30, 40]

    // const arr = ['Anubhav', 'Bixi', 'Chandu', 'Dev' ]

  return (
    <div className='bg-white border-pink-500 m-2 rounded p-5 py-3 h-80 w-80  border-2 flex justify-center items-center flex-col  '>
      {/* <h1 className='text-9xl'>{arr.map(function(){
        return 'hello'
      })}</h1> */}
      {/* {arr.map(function(elem){
        return <h1 className='text-7xl'>Hello {elem}</h1>
      })} */}

        <h1 className='text-3xl font-bold'>
            {props.user}
        </h1>
        <Button  text='hello'/>
    </div>
  )
}

export default Card
