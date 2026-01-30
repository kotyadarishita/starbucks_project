import Card from "./components/card"
import { GreenCard } from "./components/card"


import Image from "next/image";
import { Open_Sans } from "next/font/google";
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";


export default function Home() {
  return (
    
    <main className="relative bg-white h-100% pl-20 pr-20 pt-5 ">
      <div className= {`h-100% bg-white ${openSans.className}`}>
      <div
    className="absolute top-[-370px] right-[400px] w-[800px] h-[800px] bg-[#eaf6f2] rounded-full z-0"></div>
      
      <nav className="relative z-20 w-full px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Image src="/images/logo.png" width={70} height={70} alt="logo" />
          <ul className="flex gap-8">
            <li className="text-sm font-semibold text-gray-700 font-semibold leading-none tracking-[0.12cm]">COFFEE</li>
            <li className="text-sm font-semibold text-gray-700 font-semibold leading-none tracking-[0.12cm]">TEA</li>
            <li className="text-sm font-semibold text-gray-700 font-semibold leading-none tracking-[0.12cm]">MENU</li>
          </ul>
        </div>

        <div className="flex items-center border-b border-gray-400 pb-2">
        <input
          type="text"
          placeholder="SEARCH"
          className="pr-50 w-full bg-transparent outline-none text-sm tracking-widest placeholder-gray-500 font-semibold leading-none tracking-[0.12cm]"
        />
        <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
      </div>      
        <div className="flex items-center gap-8">
          <div className="font-semibold leading-none tracking-[0.12cm] flex items-center gap-2 text-sm font-semibold text-gray-700">
            <span className="text-red-500 text-2xl ">●</span>
            MY BASKET
          </div>
          <div className="text-gray-700 text-3xl ">☰</div>
        </div>
      </nav>


 <div className="flex flex-col gap-2 " > 
  <div className="flex justify-between pt-5 pb-10">

<div className="flex flex-col items-start">
  <Image src="/images/starbucks_rewards.png" alt="Starbucks Rewards" width={250} height={250} />
</div>

<div className="z-100">
      <h1 className="text-right text-6xl font-black text-[#048c63] z-100 pr-10 tracking-[-0.085cm] leading-[0.9]">
        The happiest hour <br></br> of the year
      </h1>
      <p className="text-right mt-4 text-gray-400 font-semibold text-sm z-100 pr-10 ">
        Sign up to get exclusive access to deals on drinks this holiday season.
      </p>
      <p className="text-right text-gray-400 pt-3 z-100 underline-offset-8 decoration-[px] underline pr-10 decoration-green-600 decoration-4 font-semibold">SEND ME MAGIC</p>
    </div></div></div>
      <div className="relative z-10 h-full flex items-end pb-16 ">
        <div className="mx-auto flex w-full max-w-6xl justify-evenly items-end">
          

          <Card image="/images/cup1.png" className=""/>
          {GreenCard()}
          <Card image="/images/cup3.png"/>
          <Card image="/images/cup4.png"/>
        </div>
      </div>
</div>
    </main>
  );
}