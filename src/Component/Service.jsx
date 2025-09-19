import React from 'react';
import appart from '../assets/appartment.avif';
import furnit from '../assets/furniture.avif';
import intor from '../assets/interrior.avif';
import real from '../assets/real state.avif';
const Service = () => {
  return (
       <section className='relative bg-black min-h-screen w-full pb-40'>


<h2 className=" absolute text-2xl font-serif tracking-wide uppercase text-gray-200 scale-y-125 pl-[220px] pt-6">
  Our Services
</h2>

        <h2 className='absolute text-4xl font-serif text-gray-500 scale-y-125  text-right left-[980px] pt-4'>02</h2>

        <hr className=" absolute w-[40px] border-t-4 border-white ml-[220px] mt-[105px]" />
        <h2 className='absolute text-1xl text-gray-200 scale-y-125 font-serif pt-[80px] pl-[270px] leading-[20px] tracking-wider'>INTERIOR <br/>DESIGN</h2>
        <h2 className='absolute text-sm text-gray-300 pt-[150px] pl-[220px] '>Interior design is the art and science of enhancing the <br/> interior of a space to make it more aesthetically <br/> but how it feels and functions for the people living in it <br/>pleasing, functional, and safe for the people using it <br/> It combines creativity, technical knowledge, and <br/> practical planning to transform any space—whether it’s <br/> a home, office, restaurant, or public building.</h2>
        <button className=' absolute text-gray-300 text-[12px] uppercase font-serif scale-y-125 border border-gray-300 rounded-full px-[25px] py-[5px] mt-[312px] ml-[220px] font-extralight'>
          Learn  more
        </button>
        <div className='relative  pt-20 pl-[730px]'>
          <img  className='absolute w-[290px] h-[270px] ' src={intor}/>
        </div>



     <div className="flex-1"></div> {/* fills remaining space */}
        <div className='relative pt-[380px] pl-[220px]'>
          <img className='absolute w-[325px] h-[280px] '  src={real}/>
        </div>


<div className='relative  ml-[735px] mt-[110px]'>
               <hr className="absolute w-[40px] border-t-4 border-white  mt-[-24px]" />
               </div>

       <div className='relative ml-[785px] mt-[-40px]'>
        <h1 className=' absolute text-1xl text-gray-200 font-serif uppercase tracking-wider scale-y-[1.5] leading-[18px]'>real    estate <br className='scale-y-[125]'/> projectsign</h1>
       </div>
       <div className='relative'>
                       <h2 className=' absolute text-sm text-gray-200 ml-[735px] mt-[65px]'> We are one of the most important sectors of the  <br/>  providing shelter, investment opportunities <br/>business  spaces for people around the world. <br/> It covers  a wide range of properties, including  <br/> residential  homes, commercial buildings, industrial  <br/> and land  Residential real estate focuses on places    <br/>people live from small apartments to luxury house.</h2>

       </div>
       <div className='relative'>
  <button className=' absolute text-gray-300 text-[12px] uppercase font-serif scale-y-125 border border-gray-300 rounded-full px-[25px] py-[5px] mt-[235px] ml-[730px] font-extralight'>
          Learn  more
        </button>
       </div>



              

{/* -----------left-------- */}
<div className='relative'>
                 <hr className="  absolute w-[40px] border-t-4 border-white  mt-[396px] ml-[220px]" />

</div>


               <h1 className=' text-md text-gray-200 uppercase font-serif tracking-wider scale-y-150 ml-[275px] mt-[490px] leading-[18px]'>villas <br/> and appartments</h1>
<hr className="  w-[810px] border-t-1 border-gray-700 ml-auto mr-[230px] -mt-[100px] translate-y-1/2" />

<div className='relative'>
<h2 className=' absolute text-sm text-gray-200 mt-[120px]  ml-[220px]'> We are two popular types of residential properties <br/>that cater to different lifestyles, preferences and  <br/>budgets. A villa is generally a spacious independent <br/>house often located in a gated community or  area <br/> Villas usually come with private gardens terraces <br/> parking spaces and sometimes even a personal <br/>swimming pool.<br/></h2>
</div>


<div className='relative pl-[740px] mt-[45px]  '>
  <img  className='absolute w-[295px] h-[275px]' src={appart}/>
</div>


  <div className='relative'>
  <button className=' absolute text-gray-300 text-[12px] uppercase font-serif scale-y-125 border border-gray-300 rounded-full px-[25px] py-[5px] mt-[235px] ml-[220px] font-extralight'>
          Learn  more
        </button>
        </div>


        

        <div className='relative mt-[420px] ml-[225px]'>
          <img className='absolute w-[305px] h-[286px]' src={furnit}></img>
        </div>

        <hr className="  w-[810px] border-t-1 border-gray-700 ml-auto mr-[230px] -mt-[53px] translate-y-1/2" />


{/* -----left--------- */}
<div className='relative'>
                 <hr className="  absolute w-[40px] border-t-4 border-white  mt-[78px] ml-[744px]" />


</div>


        <h1 className='text-gray-200 font-serif text-md leading-[18px] scale-y-150 uppercase tracking-wider ml-[794px] mt-[60px] '>coustom <br/>furniture</h1>
        <h2 className='text-gray-200 ml-[740px] mt-[28px] text-sm'> We refers to uniquely designed pieces that are  <br/>to meet individual preferences requirements <br/> and style choices. Unlike mass-produced items  <br/>furniture allows homeowners and businesses to  <br/> that perfectly match their vision and functionality <br/> Whether it’s a dining table made to fit a specific <br/>room size, a sofa crafted</h2>


 <div className='relative'>
  <button className=' absolute text-gray-300 text-[12px] uppercase font-serif scale-y-125 border border-gray-300 rounded-full px-[25px] py-[5px] mt-[30px] ml-[738px] font-extralight'>
          Learn  more
        </button>
        </div>

</section>

          

  );
}

export default Service;
