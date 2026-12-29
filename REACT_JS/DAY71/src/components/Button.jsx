import React from 'react'

const Button = (props) => {
  return (
    <div className='text-white bg-emerald-600 px-5 py-2 rounded m-2 w-fit h-45px font-bold text-lg'>
      {props.text}
    </div>
  )
}

export default Button
