
import React from 'react';
import door from '../assets/doors.avif';
import dini from '../assets/dining.avif';
import fitt from '../assets/fitted.avif';
import cabi from '../assets/cabinet.avif';

const Product = () => {
    
  return (
    <section className="bg-[#eeeee4] min-h-screen flex flex-col items-center py-16">
      {/* Section title */}
      <h1 className="text-2xl text-black uppercase font-serif tracking-wider scale-y-150 leading-[18px] mb-12 ml-[-610px] mt-[-10px]">       
      Our Products
      </h1>
     <h2 className='absolute text-4xl font-serif text-gray-400 scale-y-82  text-right left-[995px] mt-[-30px]'>04</h2>

<hr className="  w-[810px] border-t-1 border-gray-300 ml-auto mr-[230px] mt-[-30px] translate-y-1/2" />


      {/* Product grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-[100px] mt-[35px] ml-[-3px]">
        <img className="w-[395px] h-[250px]" src={cabi} alt="Cabinet" />
        <img className="w-[395px] h-[250px]" src={fitt} alt="Fitted" />
        <img className="w-[395px] h-[250px]" src={door} alt="Door" />
        <img className="w-[395px] h-[250px]" src={dini} alt="Dining" />
      </div>
    </section>
  );
};

export default Product;
