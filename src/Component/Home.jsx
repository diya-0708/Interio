import React from 'react';
import { Button } from 'react-scroll';
import homeimg from '../assets/1st.avif';
import sideimg from '../assets/2nd pic.avif';
import sideimgg from '../assets/3rd pic.avif';

const Home = () => {
  return (
    <div style={{background:'#eeeee4'}} className='min-h-screen '>
          <h1 className="absolute top-4 left-44 text-2xl w-10 font-serif">OTOBE</h1>
  <nav className="text-sm   pt-4">
  <ul className="flex gap-8 mx-auto bg-white max-w-sm py-2.5 rounded-full pl-6">
    <li className='font-bold'>Home</li>
    <li className="text-gray-600">About Us</li>
    <li className="text-gray-600">Our Approach</li>
    <li className="text-gray-600">Portfolio</li>
  </ul>
</nav>


      <div className="flex justify-end pr-40 -mt-10">
  <button className="bg-black text-white py-2.5 px-8 rounded-full">
    Contact Us
  </button>
</div>

  <div className='mt-4'>
    <img   class="w-[90%] mx-auto h-[508px]"  src={homeimg}></img>

  </div>




</div>
  );
}

export default Home;
