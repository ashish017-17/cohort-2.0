import React from 'react'

const Card = (props) => {
  return (
    <div className='relative h-100 w-80 bg-[#ffffffcc] rounded-3xl p-3 flex flex-col gap-2 '>

        <div className='h-30 w-full bg-amber-300 rounded-3xl bg-cover overflow-hidden'>
            <img src={props.coverImage} alt="" />
        </div>

        <div className='absolute left-11 top-18 h-25 w-25 bg-amber-700 rounded-full bg-cover overflow-hidden'>
            <img src={props.profile} alt="" />
        </div>
        
        <div className='h-68 w-full bg-[#c0c0c025] rounded-3xl p-3 flex flex-col gap-1 '>
            
            <div className='w-full flex justify-end'>
                <button className='font-bold bg-[#11a4df] text-amber-50 px-4 py-1.25 rounded-2xl'>Follow</button>
            </div>

            <div className='w-full flex justify-between'>
                <div className='flex flex-col text-center  p-2'>
                    <div>{props.postCount}</div>
                    <div className='font-bold'>Post</div>
                </div>
                <div className='flex flex-col text-center p-2'>
                    <div>{props.likesCount}</div>
                    <div className='font-bold'>Likes</div>
                </div>
                <div className='flex flex-col text-center p-2'>
                    <div>{props.viewsCount}</div>
                    <div className='font-bold'>Views</div>
                </div>
            </div>

            <div className='w-full flex flex-col items-center justify-center mt-3 '>
                <div className='w-full flex justify-center items-center'>
                    <div className='font-extrabold'>{props.fullName}</div>
                </div>

                <div className='w-full flex justify-center items-center'>
                    <div className='font-semibold'>{props.title}</div>
                </div>
            </div>
            

        </div>

    </div>
  )
}

export default Card
