import React from "react";
import { Link } from "react-router-dom";
import Favorite from '../../assets/favorite.svg'


const Card = ({items}) => {
  console.log('Items received:', items); // Add this to see the data
  
  return (
    <div className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen'>
        <h1 style={{color:'#002f34'}} className='text-2xl font-semibold mb-4'>
            Fresh recommendations
        </h1>
        <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5'>
            {items.map((item) => {
                return (
               <Link to="/Details" state={{ item }} key={item.id} style={{borderWidth:'1px', borderColor:'lightgray'}}>
                <div
                     style={{ borderWidth: '1px', borderColor: 'lightgray' }}
                     className="relative w-full h-72 rounded-md border-solid bg-gray overflow-hidden cursor-pointer"
                 >

                    
                        <div className='w-full h-40 flex justify-center items-center p-2 bg-gray-50 overflow-hidden' >
                            <img 
                                className='max-h-full max-w-full object-contain'
                                src={item.imageUrl || 'https://via.placeholder.com/150'} 
                                alt={item.title}
                                onError={(e) => {
                                    console.log('Image load error for:', item.title);
                                    e.target.src = 'https://via.placeholder.com/150'
                                }}
                            />
                        </div>
                        <div className="details p-3">
                            <h1 style={{color:'#002f34'}} className='font-bold text-xl'>
                                ₹ {item.price}
                            </h1>
                            <p className='text-sm pt-2 text-gray-600'>{item.category}</p>
                            <p className='pt-1 text-sm truncate'>{item.title}</p>


                            <div className="absolute flex justify-center items-center p-2 bg-white rounded-full top-3 right-3 cursor-pointer">
                                <img  className="w-5" src={Favorite} alt="" />

                            </div>
                        </div>
                    </div>
                    
                
                </Link>
                )
            })}
        </div>
    </div>
  )
}

export default Card