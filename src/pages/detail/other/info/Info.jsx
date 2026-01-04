import React from 'react'
import { FaSpotify } from 'react-icons/fa6'

const Info = () => {
    return (
        <div className='w-full h-auto flex items-center flex-wrap gap-x-7 gap-y-6 md:pl-5 pl-4 md:pr-7 sm:pr-5 pr-4'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRETraqkav99oDFbUFGsbCDZl0Mteg_X51A8QGEdAE7vwEtf5WxDLa__Nl6HP71zQTFI7scIFhdXe-HvmMlZTX9grvaQBvTHDmR8-dRxiCzGQ&s=10" alt="" className="md:w-52 w-full md:aspect-square  rounded-md object-cover object-center shadow-xl" />
            <div className="space-y-2">
                <p className="text-sm text-neutral-100">Playlist</p>
                <h1 className="md:text-8xl sm:text-6xl text-4xl font-black text-neutral-50 tracking-tight !mb-4">Arijit Singh Radio</h1>
                <p className="text-sm text-neutral-300">With Arijit Singh, Sajjan Raj Vaidya, G-Tech Official and more</p>
                <div className="flex items-center gap-x-2 flex-wrap gap-y-2">
                    <div className="flex items-center gap-x-1.5">
                        <FaSpotify className='text-green-400 w-6 h-6' />
                        <p className="text-sm text-neutral-100 tracking-tight font-medium">Spotify</p>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-neutral-100"></div>
                    <p className="text-sm text-neutral-100">245,867 saves</p>
                    <div className="w-1 h-1 rounded-full bg-neutral-100"></div>
                    <p className="text-sm text-neutral-100">
                        50 songs, <span className="text-neutral-300">about 3 hr 30 min</span>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Info