import React from 'react'
import { Link } from 'react-router-dom'

const Tag = ({ title, link }) => {
    return (
        <div className="w-full flex items-center justify-between">
            <h1 className="md:text-xl text-lg text-white font-bold">
                {title}
            </h1>
            <Link to={link} className='text-sm text-white font-medium hover:underline ease-in-out duration-75'>
                Show all
            </Link>
        </div>
    )
}

export default Tag