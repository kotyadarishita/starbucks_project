import Image from "next/image"

type img= {
  image: string
  className?: string
}

export default function Card({image}: img){
  return (
    <div className="relative text-[#9c968c] bg-[#e3e2de] h-[370px] w-[250px] rounded-xl pt-24 p-5 mb-15 ">
<div className="absolute bottom-2 w-10 h-10 bg-black/20 blur-xl rounded-full top-10 left-1/2"></div>
<div className="absolute bottom-2 w-32 h-4 bg-black/20 blur-xl rounded-full"></div>

 <img src={image} alt="Drink" className="absolute -top-16 left-1/2 -translate-x-1/2 w-28 "/>
  <div className="absolute bottom-1 right-15 w-25 top-19 h-2 bg-black/50 blur-md rounded-l-full z-20"></div>
  <h4 className="font-extrabold text-xl mt-5">
    Midnight Mint Mocha Frappuccino
  </h4>
  <br />

  <p className="font-semibold">Calories</p>

  <div className="flex justify-between font-semibold">
    <p>Total Fat 19g</p>
    <p>29%</p>
  </div>

  <div className="flex justify-between pl-5 pb-2 pt-2">
    <p className="text-sm font-semibold ">Saturated Fat 13g</p>
    <p className="text-sm font-semibold">65%</p>
  </div>

  <p className="pl-5 text-sm font-semibold">Trans Fat 0.5g</p>

</div>
  )
}

export function GreenCard(){
  return (
    <div className="relative bg-[#017a58] h-[520px] w-[320px] rounded-xl pt-28 p-5 pl-12 pr-12 shadow-[0_25px_50px_rgba(0,0,0,0.50)]">
<button className="absolute top-15 left-1/7 -translate-y-1/2  p-2 rounded-md z-20 ">
    <span className="text-white text-5xl font-semibold">‹</span>
  </button>

  <img
    src="/images/cup2.png"alt="Drink" className="absolute -top-21 left-1/2 -translate-x-1/2 w-35 z-10 "
  />
  <div className="absolute bottom-1 right-20 w-20 top-28 h-2 bg-black/100 blur-md rounded-l-full z-20"></div>
  <button className="absolute top-15 right-1/7 -translate-y-1/2  p-2 rounded-md z-20">
    <span className="text-white text-thin text-5xl font-semibold">›</span>
  </button>

  <h3 className="font-bold text-3xl text-white mt-7 ">
    Midnight Mint Mocha Frappuccino
  </h3>

  <div className="flex justify-between items-center mt-4">
    <span className="opacity-90 text-emerald-900 font-extrabold text-2xl">Size</span>
    <span className="inline-flex items-center gap-1 whitespace-nowrap opacity-70 border-b border-white/30 pb-1 cursor-pointer text-white text-sm">
      Select a size
      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </span>
  </div>

  <div className="flex justify-between mt-3">
    <span className="text-emerald-900 font-extrabold text-2xl">Milk</span>
    <span className="inline-flex items-center gap-1 whitespace-nowrap opacity-70 border-b border-white/30 pb-1 text-white text-sm">
      Select Milk type
      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </span>
  </div>

  <div className="flex justify-between mt-3">
    <span className="text-emerald-900 font-extrabold text-2xl">Drink</span>
    <span className="inline-flex items-center gap-1 whitespace-nowrap opacity-70 border-b text-sm border-white/30 pb-1 text-white">
      Drink type
      <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </span>
  </div>

  <button className="bg-white rounded-full mt-8 w-full h-9 text-black text-xs font-semibold leading-none tracking-[0.12cm]">
    ADD TO BASKET
  </button>

</div>
  )
}