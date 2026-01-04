import React from 'react'
import Navbar from '../../../components/navbar/Navbar'
import ArtistInfo from './artist/ArtistInfo'
import Follow from './follow/Follow'
import MusicList from './music/MusicList'
import Album from '../../main/content/album/Album'
import Footer from '../../../components/footer/Footer'
import About from './about/About'

const ArtistLayout = () => {
    return (
        <div className='flex-1 h-[calc(100vh-8.5ch)] overflow-y-scroll overflow-x-hidden bg-neutral-800/30 rounded-md relative'>
            {/* Navbar */}
            <div className="w-full sticky top-0 z-50">
                <Navbar className={"bg-gray-950"} />
            </div>

            <div className="w-full h-full pb-6 bg-gradient-to-b from-gray-950 via-gray-800/30 to-transparent space-y-5">
                {/* Artist Info */}
                <ArtistInfo />

                <div className="w-full min-h-screen  md:pl-5 pl-4 md:pr-7 sm:pr-5 pr-4 pb-4 space-y-10">
                    <div className="space-y-7">
                        {/* Play, Follow Section */}
                        <Follow />

                        {/* Music List */}
                        <MusicList />
                    </div>

                    {/* Album */}
                    <Album />

                    {/* About Artist */}
                    <About />

                    {/* Footer */}
                    <Footer />
                </div>
            </div>
        </div>
    )
}

export default ArtistLayout