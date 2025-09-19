import React from 'react';
import abtimg from '../assets/2nd pic.avif';
import abtimg2 from '../assets/3rd pic.avif';

const About = () => {
  return (
        <div style={{background:'#eeeee4'}} className='min-h-screen '>
        <h1 className='text-3xl font-serif  pl-56 pt-10 text-gray-600'>ABOUT OTOBE</h1>
        <h2 className='text-5xl font-serif text-right text-gray-400 pr-52 -mt-12'>o1</h2>

<hr className="w-[833px] border-t-1 border-gray-300 ml-auto mr-52 mt-2" />

        {/* left  */}
        <div className=' relative pt-9 pl-56'>
        <img className=' absolute w-96 h-[340px]' src={abtimg}></img>
        </div>

        <h3 className=' text-black pl-[670px] -mt-62 '>Decor sets the mood and atmosphere of any space and <br/> reflecting style, theme, and personality. Thoughtful ours <br/> decoration combines colors</h3>
      
      <div className='relative'>
                <img  className= ' absolute -top-[10px] w-96 h-[345px] ml-[670px] pt-8' src={abtimg2}></img>
      </div>
      </div>

  );
}

export default About;
