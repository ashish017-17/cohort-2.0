import React from 'react'
import Card from './Card';

const User = () => {

    const users = [
  {
    fullName: "Clark Kent",
    title: "The Man of Steel",
    profile: "https://randomuser.me/api/portraits/men/32.jpg",
    coverImage: "https://images.unsplash.com/photo-1641638037266-2d9c5d9b3428?auto=format&fit=crop&w=1200&q=80",
    likesCount: 24800,
    postCount: 136,
    viewsCount: 584000,
    followed: true
  },
  {
    fullName: "Bruce Wayne",
    title: "The Dark Knight",
    profile: "https://randomuser.me/api/portraits/men/11.jpg",
    coverImage: "https://images.unsplash.com/photo-1505273471770-de630b5d5c5d?auto=format&fit=crop&w=1200&q=80",
    likesCount: 19600,
    postCount: 98,
    viewsCount: 431000,
    followed: false
  },
  {
    fullName: "Diana Prince",
    title: "Amazon Champion",
    profile: "https://randomuser.me/api/portraits/women/44.jpg",
    coverImage: "https://images.unsplash.com/photo-1682547095505-aefe40454fac?auto=format&fit=crop&w=1200&q=80",
    likesCount: 22100,
    postCount: 114,
    viewsCount: 502000,
    followed: true
  },
  {
    fullName: "Barry Allen",
    title: "The Fastest Man Alive",
    profile: "https://randomuser.me/api/portraits/men/41.jpg",
    coverImage: "https://images.unsplash.com/photo-1595120281949-92832ad8ea5f?auto=format&fit=crop&w=1200&q=80",
    likesCount: 17300,
    postCount: 207,
    viewsCount: 389000,
    followed: false
  },
  {
    fullName: "Arthur Curry",
    title: "King of Atlantis",
    profile: "https://randomuser.me/api/portraits/men/51.jpg",
    coverImage: "https://images.unsplash.com/photo-1706047837451-bbe6a30b05a9?auto=format&fit=crop&w=1200&q=80",
    likesCount: 15900,
    postCount: 87,
    viewsCount: 342000,
    followed: true
  },
  {
    fullName: "Hal Jordan",
    title: "Emerald Guardian",
    profile: "https://randomuser.me/api/portraits/men/22.jpg",
    coverImage: "https://images.unsplash.com/photo-1722935972213-789c75d0199f?auto=format&fit=crop&w=1200&q=80",
    likesCount: 14200,
    postCount: 76,
    viewsCount: 318000,
    followed: false
  },
  {
    fullName: "Peter Parker",
    title: "Your Friendly Neighborhood Spider-Man",
    profile: "https://randomuser.me/api/portraits/men/75.jpg",
    coverImage: "https://images.unsplash.com/photo-1562540805-17721dda51f6?auto=format&fit=crop&w=1200&q=80",
    likesCount: 28700,
    postCount: 241,
    viewsCount: 691000,
    followed: true
  },
  {
    fullName: "Steve Rogers",
    title: "The First Avenger",
    profile: "https://randomuser.me/api/portraits/men/7.jpg",
    coverImage: "https://images.unsplash.com/photo-1714036806265-d9e0bbea237a?auto=format&fit=crop&w=1200&q=80",
    likesCount: 20400,
    postCount: 121,
    viewsCount: 476000,
    followed: false
  },
  {
    fullName: "Carol Danvers",
    title: "Cosmic Avenger",
    profile: "https://randomuser.me/api/portraits/women/68.jpg",
    coverImage: "https://images.unsplash.com/photo-1563738068154-8d2e9f19ed62?auto=format&fit=crop&w=1200&q=80",
    likesCount: 23100,
    postCount: 109,
    viewsCount: 547000,
    followed: true
  },
  {
    fullName: "T'Challa",
    title: "King of Wakanda",
    profile: "https://randomuser.me/api/portraits/men/66.jpg",
    coverImage: "https://images.unsplash.com/photo-1721833963573-0bf0454d6a97?auto=format&fit=crop&w=1200&q=80",
    likesCount: 18700,
    postCount: 93,
    viewsCount: 405000,
    followed: false
  }
];

  return (
    <div className='grid grid-cols-4 gap-4'>
      {users.map(function(elem){
        return <Card fullName ={elem.fullName} title={elem.title} profile={elem.profile} coverImage={elem.coverImage} likesCount={elem.likesCount} postCount={elem.postCount} viewsCount={elem.viewsCount} followed={elem.followed}  />
      })}
    </div>
  )
}

export default User
