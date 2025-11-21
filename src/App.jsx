import React, { useState, useEffect } from "react";
import coffees from "../src/assets/coffee.jpg"
import coffeehot from "../src/assets/coffeehot.jpg"
import coffeecold from "../src/assets/coffeecold.jpg"
import pastry from "../src/assets/pastry.jpg"
import cold from "../src/assets/cold.jpg"
import lungo from "../src/assets/Lungo .jpg"
import dalgona from "../src/assets/Dalgona.jpg"
import ice from "../src/assets/ice.jpg"
import filter from "../src/assets/filter.jpg"
import chocolate from "../src/assets/Chocolate.jpg"
import australian from "../src/assets/Australian.jpg"
import gulab from "../src/assets/gulab.jpg"
import churros from "../src/assets/Churros.jpg"
import beans from "../src/assets/beans.jpg"
import thanku from "../src/assets/thanku.jpg"
import beanss from "../src/assets/beanss.jpg"
import facebook from "../src/assets/facebook.jpg"
import insta from "../src/assets/insrta.jpg"
import twitter from "../src/assets/twitter.jpg"
import link from "./assets/link.jpg"
export default function App() {
  const categories = ["Home", "Coffee", "Bakery", "Shop","About","Login","Search Bar"];
  const coffee = [
    { name: "Hot Coffee", img: coffeehot },
    { name: "Cold Coffee", img: coffeecold },
    { name: "Cup Coffee", img: coffees },
    { name: "Pastry", img: pastry },
  ];
  const [current, setCurrent] = useState(0);
  const ImageTrackList = [
  {
    image: thanku,
    title: "Best Coffee",
    description: "Taste the freshness of handpicked beans.",
  },
  {
    image: thanku,
    title: "Happy Customers",
    description: "Join thousands of satisfied coffee lovers.",
  },
  {
    image: thanku,
    title: "Cozy Vibes",
    description: "Enjoy your coffee with a perfect atmosphere.",
  },
];
useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % ImageTrackList.length);
  }, 3000); 
  return () => clearInterval(interval); 
}, []);     
  return (
    <> 
      {/* Navbar */}
     
      <section className='relative flex justify-between items-center px-14 py-6 gap-12 bg-amber-50'>
        <h1 className='text-2xl font-semibold'>COFFEE</h1>
        <ul className='flex justify-center flex-1  flex-row gap-10 text-2xl font-semibold'>
          {categories.map((item, index) => (
            <li key={index} className='text-xl font-semibold gap-6 cursor-pointer hover:text-amber-700'>
              {item}
            </li> 
          ))}
        </ul>    
      </section>

      {/* Home Section */}
      <section className='relative flex-col md:flex-row justify-center items-center px-8 py-48 gap-4 bg-amber-50'>
        <img src={coffees} alt="" className='w-full h-full object-cover z-0 inset-0 absolute' />
        <div className='relative z-10'>
          <h2 className='text-xl text-white font-semibold'>Welcome!</h2>
          <p className='text-3xl text-white font-semibold'>
            We Serve Richest Coffee <br />
            In The City!
          </p>
          <button className='mt-4 bg-amber-50 text-black px-4 py-2 rounded hover:bg-amber-200'>
            Order Now
          </button>
        </div>    
      </section>

      {/* Coffee Icons */}
      <section className='flex flex-col md:flex-row justify-center items-center gap-14 p-6 bg-amber-50'>       
        <ul className="flex justify-center items-center text-gray-700 gap-8">
          {coffee.map((cat, i) => (
            <li key={i} className="flex flex-col items-center cursor-pointer hover:text-blue-600 transition font-semibold">
              <img src={cat.img} alt={cat.name} className="w-16 h-16 object-cover mb-2 rounded-full" />
              {cat.name}
            </li>
          ))}
        </ul>       
      </section> 

      {/* first grid */}

  <section className='flex justify-center items-center px-4 py-4 gap-8 bg-amber-50'>
  <div className=' '>
  <h2 className=' text-3xl mt-4 font-semibold text-center '>OUR SPECIAL COFFEE</h2> 
  <hr className=" w-24 border-2 border-amber-950 mx-auto mt-2" />       
  <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-24'>
    <div className='flex flex-col items-center  p-4 bg-amber-50 '>
      <img src={lungo} alt="" className='w-auto h-72' />
      <h2>Lungo Coffee</h2>
      <p>Rs.199</p>
      <button className='mt-2 bg-gray-600 text-white px-4 py-2 rounded  hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>   
    <div className='flex flex-col items-center p-4  bg-amber-50 '>
      <img src={dalgona} alt="" className='w-auto h-72' />
      <h2>Dalgona Coffee</h2>
      <p>Rs.159</p>
      <button className='mt-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div> 
    <div className='flex flex-col items-center p-4 bg-amber-50'>
      <img src={ice} alt="" className='w-auto h-72' />
      <h2>Iced Coffee</h2>
      <p>Rs.149</p>
      <button className='mt-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>    
    <div className='flex flex-col items-center p-4 bg-amber-50'>
      <img src={filter} alt="" className='w-auto h-72' />
      <h2>Filter Coffee</h2>
      <p>Rs.59</p>
      <button className='mt-2 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>
  </div>
  </div>
</section>

{/* second grid */}
 <section className='flex justify-center items-center px-4 py-4 gap-8 bg-amber-50'>
  <div className=' '>
  <h2 className=' text-3xl mt-4 font-semibold text-center '>OUR SPECIAL DESSERT</h2> 
  <hr className=" w-24 border-2 border-amber-950 mx-auto mt-2" />    
  <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mt-24'>
    <div className='flex flex-col items-center  p-4 bg-amber-50 '>
      <img src={gulab} alt="" className='w-auto h-72' />
      <h2>Gulab Jamun</h2>
      <p>Rs.199</p>
      <button className='mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>   
    <div className='flex flex-col items-center p-4  bg-amber-50 '>
      <img src={chocolate} alt="" className='w-auto h-72' />
      <h2>Chocolate Tiramisu</h2>
      <p>Rs.250</p>
      <button className='mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div> 
    <div className='flex flex-col items-center p-4 bg-amber-50'>
      <img src={churros} alt="" className='w-auto h-72' />
      <h2>Churros</h2>
      <p>Rs.170</p>
      <button className='mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>    
    <div className='flex flex-col items-center p-4 bg-amber-50'>
      <img src={australian} alt="" className='w-auto h-72' />
      <h2>Australian Lamingtons</h2>
      <p>Rs.280</p>
      <button className='mt-2 bg-black text-white px-4 py-2 rounded hover:bg-gray-700 hover:text-cyan-700'>Order now</button>
    </div>
  </div>
  </div>
</section>

{/* check out */}

<section className='relative flex-col md:flex-frow justify-center items-center gap-8 px-14 py-48 bg-amber-50'> 
  <img src={beans}alt=""className='inset-0 w-full h-full absolute object-cover'/>  
  <div className="absolute inset-0 bg-black/40"></div>  
  <div className='relative text-center z-10'>
    <h2 className='mb-6 text-2xl font-bold text-white'>
      Check Out Our Best <br />
      Coffee Beans
    </h2>
    <button className='rounded-lg px-6 py-4 bg-amber-950 text-white cursor-pointer hover:bg-black hover:text-white'>
      Explore Our Product...
    </button>
  </div>   
</section>

{/* customer */}

<section className="flex flex-col md:flex-row justify-center items-center px-8 py-6 gap-6 mt-20 mb-20 mt-10shadow bg-amber-50">
  <h2 className="text-2xl font-mono text-amber-800">Come & Join</h2>
  <h2 className="text-2xl font-mono text-amber-800">Our Happy Customer</h2>
  <div className="relative w-full h-80 overflow-hidden rounded-xl">
    {ImageTrackList.map((item, index) => (
      <div
        key={index} className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-opacity duration-1000 ${
          index === current ? "opacity-100" : "opacity-0"
        }`} >
        <img src={item.image}alt={`slide-${index}`}className="w-full h-full object-cover rounded-xl"/>
        <div className="absolute bottom-10 bg-black/50 text-white p-4 rounded-lg">
          <h3 className="text-xl font-bold">{item.title}</h3>
          <p className="text-sm">{item.description}</p>
        </div>
      </div>
    ))}
  </div>
</section>

{/* footer */}

{/* footer with image */}
<section className='relative flex justify-center items-center px-6 py-24'>
  <img
    src={beanss}
    alt="Footer Background"
    className='absolute inset-0 w-full h-full object-cover'
  />
  <div className="absolute inset-0 bg-black/50"></div> {/* overlay */}
  <div className='relative z-10 text-center max-w-2xl'>
    <h2 className='font-mono text-3xl md:text-4xl font-bold text-white'>
      Start Your Coffee Journey With Us
    </h2>
    <p className="mt-4 text-white text-lg md:text-xl">
      Subscribe now and enjoy exclusive offers, rewards, and updates.
    </p>
    <button className='mt-6 bg-amber-950 text-white px-6 py-3 rounded-lg hover:bg-black transition'>
      Subscribe
    </button>
  </div>
</section>

{/* footer */}

<footer className="flex flex-col md:flex-row justify-between items-start gap-12 bg-cyan-800 px-6 md:px-12 py-10 text-white"> 
  <h2 className="font-extrabold font-mono text-3xl">Coffee</h2>  
  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full md:w-auto">
    <div>
      <h3 className="font-bold text-lg mb-2">Privacy</h3>
      <ul className="space-y-1 text-sm">
        <li>Privacy Policy</li>
        <li>Terms of Service</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-lg mb-2">Company</h3>
      <ul className="space-y-1 text-sm">
        <li>About Us</li>
        <li>Contact</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-lg mb-2">Support</h3>
      <ul className="space-y-1 text-sm">
        <li>Help Center</li>
        <li>FAQs</li>
      </ul>
    </div>
    <div>
      <h3 className="font-bold text-lg mb-2">Products</h3>
      <ul className="space-y-1 text-sm">
        <li>Coffee</li>
        <li>Desserts</li>
      </ul>
    </div>
  </div>  
  <div>
    <h2 className="font-extrabold font-mono text-2xl mb-2">Follow Us</h2>
    <ul className="flex items-center gap-4">
      <li><img src={insta} alt="Instagram" className="size-8" /></li>
      <li><img src={facebook} alt="Facebook" className="size-8" /></li>
      <li><img src={link} alt="LinkedIn" className="size-8" /></li>
      <li><img src={twitter} alt="Twitter" className="size-8" /></li>
    </ul>
  </div>
</footer>
</>
);
}
