import React, { useCallback, useContext } from "react";
import { Link } from "react-router-dom";
import Favorite from '../../assets/favorite.svg'

import { userContext } from "../../userContext";

const Card = ({ items, onDelete, onEdit, currentUserId }) => {
  const user = useContext(userContext);

  return (
    <div className='p-10 px-5 sm:px-15 md:px-30 lg:px-40 min-h-screen'>
      <h1 className='text-2xl font-semibold mb-4' style={{ color: '#002f34' }}>
        Fresh recommendations
      </h1>

      <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pt-5'>
        {items.map((item) => (
          <div
            key={item.id}
            className="relative w-full h-72 rounded-md border border-gray-300 bg-gray overflow-hidden"
          >
            {item.userId === currentUserId && (
              <div className="absolute top-3 right-3 z-20 flex space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(item);
                  }}
                  className="w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600"
                >
                  ✏️
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                  className="w-8 h-8 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  🗑️
                </button>
              </div>
            )}

            <Link to="/Details" state={{ item }}>
              <div className='w-full h-40 flex justify-center items-center p-2 bg-gray-50'>
                <img
                  className='max-h-full max-w-full object-contain'
                  src={item.imageUrl || 'https://via.placeholder.com/150'}
                  alt={item.title}
                />
              </div>

              <div className="details p-3">
                <h1 className='font-bold text-xl'>₹ {item.price}</h1>
                <p className='text-sm pt-2 text-gray-600'>{item.category}</p>
                <p className='pt-1 text-sm truncate'>{item.title}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Card