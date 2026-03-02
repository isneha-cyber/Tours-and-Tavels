

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'; // Core Swiper styles
import 'swiper/css/navigation'; // For navigation buttons
import 'swiper/css/pagination'; // For pagination dots
import { Navigation, Pagination, Autoplay } from 'swiper/modules'; // Import modules

// Import images and other dependencies
import sliderImage from './assets/images/slider-1.jpg';
import sunImage from './assets/images/sun.png';
import cartImage from './assets/images/cart.png';
import wishlistImage from './assets/images/wishlist.png';
import slidermask from './assets/images/slider-mask.png';
import homeadventure from './assets/images/home-adventure-idea-01.jpg';
import imagecaption2 from './assets/images/image-caption-2.jpg';
import imagecaption3 from './assets/images/image-caption-3-420x420.jpg';
import imagecaption4 from './assets/images/image-caption-4-420x420.jpg';
import homebg from './assets/images/home-bg-intro.jpg';
import homeshape from './assets/images/home-mask-shape.png';
import overlap from './assets/images/overlap-image.jpg';
import iconsbg from './assets/images/icon-section-bg.jpg';
import bird from './assets/images/bird.png';
import mount from './assets/images/mount.png';
import maskpine from './assets/images/mask-pine.jpg';
import './index.css';
import './App.css';
import { FaSailboat } from 'react-icons/fa6';




function App() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };
  const activities = [
    {
      img: '/src/assets/images/home-adventures-01.jpg',
      title: 'Mount Streaming Camping',
      price: '$81.50',
    },
    {
      img: '/src/assets/images/activity-img-1.jpg',
      title: 'Mount Rock Climbing',
      price: '$98',
    },
    {
      img: '/src/assets/images/activity-img-2.jpg',
      title: 'Jungle Safari',
      price: '$120',
    },
    {
      img: '/src/assets/images/activity-img-3.jpg',
      title: 'Mount Rock Climbing',
      price: '$120',
    },
  ];

  const CusttomNavigationSlider = () => {
  }
  const activity = [
    {
      img2: '/src/assets/images/rise.png',
      img: '/src/assets/images/home-testi-001.jpg',
      name: 'Vera Ferminga',
      text: 'lorem3 ioshcohas hiuashc b hsgtyf hzhuf gFZtfsf fchjhv xjb jbxv v hxb yscghshbc uf hh  uygcs cbbh yasag   hsaabyuvxc zxcBZHBc vxcv xygcs sgcsbhc',
      aim: 'photography',
    },
    {
      img2: '/src/assets/images/rise.png',
      img: '/src/assets/images/home-testi-002.jpg',
      name: 'Nicolla Joe',
      text: 'hi there way to my set aina mt namei havw  i  habe ij  kjhfnkjsf   jion vnvn v jnvn jffhfuh b  hb vjdiukjruh bb buginvhv ghbd uhksbhb uhb hfukbf khf',
      aim: 'photography',
    },
    {
      img2: '/src/assets/images/rise.png',
      img: '/src/assets/images/home-testi-004.jpg',
      name: 'Jackeline Fernanda',
      text: 'Photographer there  arfe k hru ihf jnfei irya. hukhjnefuikbf hfujkbf.je oihjflnfkghbf r hfuehbh nuyweh nahuir ubto  hukhfkbwj i lolve yur euhf jbn bkwbfnhrgjdbviuksj',
      aim: 'photography',
    },
    {
      img2: '/src/assets/images/rise.png',
      img: '/src/assets/images/testimonial-img-1.jpg',
      name: 'Saran Hilton',
      text: 'Professor Photographer there  arfe k hru ihf jnfei iryakhken ihkwwfkbef ihfkhe. hur hfuehbh nuyweh nahuir ubto  hukhfkbwj i lolve yur euhf jbn bkwbfnhrgjdbviuksj',
      aim: 'photography',
    },
  ];





  return (
    <>
      <section className="relative h-screen bg-fixed overflow-hidden">
        {/* Background Image */}

        {/* Desktop Navigation */}
        <nav className="absolute top-0 left-0 px-6 py-4 flex justify-between items-center z-20 w-full lg:flex hidden">
          <div className="font-bold text-white text-[30px]">Adventor.</div>
          <div className="flex space-x-8">
            <a href="#home" className="text-white hover:text-indigo-400">Home</a>
            <a href="#about" className="text-white hover:text-indigo-400">About</a>
            <a href="#shop" className="text-white hover:text-indigo-400">Shop</a>
            <a href="#adventures" className="text-white hover:text-indigo-400">Adventures</a>
            <a href="#blog" className="text-white hover:text-indigo-400">Blog</a>
            <a href="#contact" className="text-white hover:text-indigo-400">Contact</a>
            <a href="#cart" className="text-white hover:text-indigo-400">
              <img src={cartImage} alt="Cart Icon" className="w-6 h-6" />
            </a>
            <a href="#wishlist" className="text-white hover:text-indigo-400">
              <img src={wishlistImage} alt="Wishlist Icon" className="w-6 h-6" />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="menu-btn"
          className="absolute top-4 right-4 z-30 lg:hidden p-2 bg-white rounded-md shadow-md"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-black"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 z-10 overflow-hidden"
          style={{ backgroundImage: `url(${sliderImage})`, backgroundAttachment: 'fixed' }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <img src={sunImage} alt="Sun Icon" className="w-24 h-24 sm:w-32 sm:h-32 object-contain" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-2">
              Discover the
            </h1>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold text-white mb-6">
              Adventure Travel
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8">
              Your Best Adventure Deals with nature.
            </p>
            <button
              className="bg-white text-black px-4 py-2 sm:px-6 sm:py-3 rounded-full font-medium hover:bg-gray-200 transition-colors duration-300"
              aria-label="View Adventures"
            >
              View Adventures
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Offcanvas Menu */}
      <div
        id="offcanvas-menu"
        className={`fixed inset-y-0 left-0 w-64 bg-white shadow-lg transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          } transition-transform duration-300 ease-in-out z-50`}
        aria-hidden={!isMenuOpen}
      >
        <div className="p-4">
          <button
            id="close-btn"
            className="text-gray-700 hover:text-indigo-600 focus:outline-none mb-4"
            onClick={closeMenu}
            aria-label="Close Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="block text-gray-700 hover:text-indigo-600">Home</a>
            </li>
            <li>
              <a href="#about" className="block text-gray-700 hover:text-indigo-600">About</a>
            </li>
            <li>
              <a href="#shop" className="block text-gray-700 hover:text-indigo-600">Shop</a>
            </li>
            <li>
              <a href="#adventures" className="block text-gray-700 hover:text-indigo-600">Adventures</a>
            </li>
            <li>
              <a href="#blog" className="block text-gray-700 hover:text-indigo-600">Blog</a>
            </li>
            <li>
              <a href="#contact" className="block text-gray-700 hover:text-indigo-600">Contact</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Additional Image */}

      <div className=" hero relative z-20" >
        <img src={slidermask} alt="Slider Mask" className="w-full mt-[-53px]" />
      </div>
      <section className='overflow-hidden'>
        <div className="max-w-7xl mx-auto h-auto mb-12 " style={{ backgroundImage: `url(${homebg})` }}>
          <div className="  text-center py-24">
            <p className="font-bold text-4xl text-blue-500">Take yourself</p>
            <h2 className='font-bold text-4xl mb-6'>Adventure Ideas</h2>
          </div>

          <div className="flex justify-center  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">

            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              {/* Image */}
              <img src={homeadventure} alt="Home Adventure" className="rounded-full w-62 h-62 object-cover" />

              {/* Title */}
              <h2 className="font-bold text-2xl sm:text-3xl hover:text-orange-500">Zip line</h2>

              {/* Description */}
              <p className="text-lg px-4 text-center">
                Add some adrenalin to your travel senses by zipline travel.
              </p>

              {/* Button */}
              <button className="bg-black text-white px-6 py-3 sm:px-10 sm:py-4 font-medium hover:bg-orange-200">
                Enquire
              </button>
            </div>

            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <img src={imagecaption2} alt=" Imagecaption2" className='rounded-full w-62 h-62 object-cover' />
              <h2 className='font-bold text-2xl sm:text-3xl hover:text-orange-500 '>Kayaking</h2>
              <p className='text-lg px-4 text-center'>Kayaking makes takes thrill to the next level.</p>
              <button className='bg-black text-white px-6 py-3 sm:px-10 sm:py-4 font-medium hover:bg-orange-200'>Enquire</button>
            </div>

            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <img src={imagecaption3} alt="homeadventure Image" className='rounded-full w-62  h-62 object-cover' />
              <h2 className='font-bold text-2xl sm:text-3xl hover:text-orange-500  '>Bungee Jumping</h2>
              <p className='text-lg px-4 text-center'>Bungee jumps is one of the most exhilarating adventure.</p>
              <button className='bg-black text-white px-6 py-3 sm:px-10 sm:py-4 font-medium hover:bg-orange-200'>Enquire</button>
            </div>

            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <img src={imagecaption4} alt="homeadventure Image" className='rounded-full w-62 h-62 object-cover' />
              <h2 className='font-bold text-2xl sm:text-3xl hover:text-orange-500 '>Caneoing</h2>
              <p className='text-lg px-4 text-center'>Just sail in the calm waters of the sea with complete safety.</p>
              <button className='bg-black text-white px-6 py-3 sm:px-10 sm:py-4 font-medium hover:bg-orange-200'>Enquire</button>
            </div>
          </div>
        </div>
      </section>






      <div
        className="bg-[#e3ebe4] bg-no-repeat bg-center bg-cover relative"
        style={{ backgroundImage: `url(${homeshape})` }}
      >

        {/* Content inside the section (optional) */}
        <div className="relative z-10 max-w-[90%] mx-auto h-screen">

          <div className="grid grid-cols-1 md:grid-cols-2 p-16">


            <div className="text bg-white sm:p-24	">
              <h1 className="font-bold text-4xl mb-6">Making Adventure tours, activities affordable.</h1>
              <div className=" w-[150px] h-[1px] bg-orange-500 my-16"></div>
              <p classname="mb-6">Find an adventure, create a hobby that is related to nature in its vert pristiene shape for your goodness. Tempor incididunt ut labore. Et dolore magna aliqua. Quitts ipsum suspendisse ultrices gravida.</p>
            </div>
            <div className="img">

              <img className='sm:w-[600px] sm:h-[400px]   sm:absolute sm:top-50vh sm:right-[150px] sm:mt-[120px] ' src={overlap} alt="bg" />
            </div>

          </div>
        </div>
      </div>



      <div className="text-center font-bold text-4xl mb-6">
        <h2 className="text-[#1dc5ce] text-2xl">Select Your Activity</h2>
        <p>Explore Activities</p>
      </div>

      <div className="slick-slider relative">
        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            prevEl: '.custom-prev', // Selector for the previous button
            nextEl: '.custom-next', // Selector for the next button
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 3 },
          }}
          className="max-w-7xl mx-auto"
        >
          {/* Dynamically generate slides */}
          {activities.map((activity, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center justify-center text-center">
                <img
                  src={activity.img}
                  alt={activity.title}
                  className="w-full h-[350px] object-cover rounded-lg"
                />
                <h1 className="text-2xl font-bold mt-4">{activity.title}</h1>
                <p>Start from</p>
                <p className="text-orange-500 text-2xl font-bold">{activity.price}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom navigation buttons */}
        <button className="custom-prev absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
          <img
            src="/src/assets/images/advance-carousel-left.png"
            alt="Previous"
            className="w-10 h-10"
          />
        </button>
        <button className="custom-next absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
          <img
            src="/src/assets/images/advance-carousel-right.png"
            alt="Next"
            className="w-10 h-10"
          />
        </button>
      </div>



      <div className="w-full  py-24  items-center  bg-cover bg-center"
        style={{ backgroundImage: `url(${iconsbg})` }}>

        <div className="items-center text-center  mt-8 mb-6 ">
          <h2 className='text-blue-500 text-2xl'>Value Before Business</h2>
          <h1 className='text-4xl font-bold'>We Offer the best</h1>
        </div>


        <div
          className=" grid grid-cols-6 sm:grid-cols-3  md:grid-cols-3 sm:gap-4 mt-6 mb-6 max-w-8xl mx-auto" >
          <div className="w-[500px] h-[450px] p-8 sm:block hidden">
          </div>

          <div className="w-[500px] h-[450px] px-25 py-8">
            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/1.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>

            <div className=" w-[200px] h-[2px] bg-gray-500 my-4"></div>

            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/1.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>

            <div className=" w-[200px] h-[2px] bg-gray-500 my-4"></div>

            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/2.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>
          </div>


          <div className="w-[500px] h-[450px] px-25 py-8">
            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/3.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>

            <div className=" w-[200px] h-[2px] bg-gray-500 my-4"></div>


            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/4.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>


            <div className=" w-[200px] h-[2px] bg-gray-500 my-4"></div>

            <div className=" flex gap-8">
              <img className='w-[50px] h-[50px]' src="/src/assets/images/5.png" alt="" />
              <div className="m">
                <h2 className='text-black-500 text-2xl'>Various Adventure</h2>
                <p>Tempor incididunt ut labore lore magna aliqua sem utna.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="h-auto sm:h-screen w-full py-24"
        style={{ backgroundImage: `url(${bird})` }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid  grid-cols-1 md:grid-cols-2 gap-4 mt-16 p-8">
            {/* Left Column */}
            <div className="space-y-4 px-18">
              <h1 className="text-2xl text-blue-500 font-bold">Deliciously near you</h1>
              <h2 className="text-5xl font-bold">Our Footprints</h2>
              <p className="pt-12">
                Tempor incididunt ut labore. Et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
              </p>
            </div>

            {/* Right Column */}
            {/* Right Column */}
            <div>
              {/* Circular Counters Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center gap-8 mt-6 max-w-7xl mx-auto mb-16 sm:mb-0">
                <div className="bg-black text-white text-center w-fit h-fit p-12 rounded-full">
                  <h2 className="text-4xl">23+</h2>
                  <p className="text-base">Cities</p>
                </div>
                <div className="bg-black text-white text-center w-fit h-fit p-12 rounded-full">
                  <h2 className="text-4xl">50+</h2>
                  <p className="text-base">Projects</p>
                </div>
                <div className="bg-black text-white text-center w-fit h-fit p-12 rounded-full">
                  <h2 className="text-4xl">100+</h2>
                  <p className="text-base">Clients</p>
                </div>
              </div>

              {/* Bottom Text Section */}
              <div className="bottom-text p-8 sm:p-20 bg-gray-100 rounded-lg">
                <blockquote className="text-gray-700 text-lg sm:text-xl italic">
                  “Life shrinks or expands in proportion to one’s courage.”
                </blockquote>
                <h2 className="text-gray-500 text-xl sm:text-2xl mt-4 text-center">
                  — Anais Nin
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>




      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="text-blue-500 text-xl sm:text-2xl">Client Testimonial</h1>
        <h2 className="text-5xl font-bold">Adventure Talks</h2>
      </div>
      <div className="slick-slider relative py-24">
        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            prevEl: '.custom-prev', // Selector for the previous button
            nextEl: '.custom-next', // Selector for the next button
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
            1280: { slidesPerView: 1 },
          }}
          className="max-w-7xl mx-auto"
        >
          {/* Dynamically generate slides */}
          {activity.map((activity, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center justify-center text-center">
                <img src={activity.img2} alt={activity.img2} className="w-[180px] h-[80px] relative" />
                <img
                  src={activity.img}
                  alt={activity.name}
                  className="w-[120px] h-[120px] object-cover rounded-full mt-[-50px] "
                />
                <div className="max-w-5xl mx-auto">
                  <p className="text-grey-500 text-lg  p-8 letter-spacing-[8px]">{activity.text}</p>
                  <h1 className="text-2xl font-bold mt-4">{activity.name}</h1>
                  <p className="text-grey-500 text-lg mt-4">{activity.aim}</p>

                </div></div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom navigation buttons */}
        <button className="custom-prev absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
          <img
            src="/src/assets/images/advance-carousel-left.png"
            alt="Previous"
            className="w-10 h-10"
          />
        </button>
        <button className="custom-next absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
          <img
            src="/src/assets/images/advance-carousel-right.png"
            alt="Next"
            className="w-10 h-10"
          />
        </button>
      </div>



      <div
        className="h-[350px] w-full px-20 "
        style={{ backgroundImage: `url(${mount})`, backgroundPosition: 'top right', backgroundSize: '60% auto', backgroundRepeat: 'no-repeat' }}
      >

        <div className="flex justify-spacearound space-x-4 px-16 py-16 ">
          <img src="./src/assets/images/instagram.png" alt="#" className='w-[50px] h-[50px]' />
          <h2 className='text-5xl font-bold'>#Venture</h2>
        </div>

      </div>

      <div className="w-full " style={{ backgroundImage: `url(${maskpine})`, backgroundSize: 'cover', backgroundPosition: 'center bottom' }}>
        <div className=" place-items-center h-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            <div className="w-[220px] h-[220px]">
              <img src="./src/assets/images/venture.png" alt="Venture" className="w-full h-full object-contain" />
            </div>
            <div className="w-[220px] h-[220px]">
              <img src="./src/assets/images/mountain.png" alt="Mountain" className="w-full h-full object-contain" />
            </div>
            <div className="w-[220px] h-[220px]">
              <img src="./src/assets/images/moon.png" alt="Moon" className="w-full h-full object-contain" />
            </div>
            <div className="w-[220px] h-[220px]">
              <img src="./src/assets/images/wildtree.png" alt="Wild Tree" className="w-full h-full object-contain" />
            </div>
          </div>
          <div className="sm:my-18 my-8 ">
            <h2 className='sm:text-3xl font-bold text-blue-500 sm:px-32 px-32'>Suscribe Now</h2>
            <p className='sm:text-6xl font-bold text-black-500 px-24'>Get the Latest News</p>
          </div>
          <form>
            <label className=' ' >
              <input className=' bg-white sm:px-48 sm:py-4 px-12 py-4' type="text" placeholder='Enter Email' />
            </label>
          </form>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 grid-cols-1 gap-12 text-white mt-20 max-w-7xl mx-auto text-center item-center" >
            <div className="d">
              <h2 className='text-2xl font-bold px-4'>Adventor.</h2>
              <p>Going on an adventure is not about just fun, its all about yourself and entertaining Get the best out adventure activities in you and start living the moment.</p>
              <div className="grid grid-cols-4 gap-4 sm:gap-12 flex justify-center items-center mx-12  mt-8">
                <div className="w-16 sm:w-8"><img src="./src/assets/images/twitter.png" alt="" /></div>
                <div className="w-16 sm:w-8"><img src="./src/assets/images/social.png" alt="" /></div>
                <div className="w-16 sm:w-8"><img src="./src/assets/images/facebook.png" alt="" /></div>
                <div className="w-16 sm:w-8"><img src="./src/assets/images/message.png" alt="" /></div>
              </div>
            </div>
            <div className="d">
              <h2 className='text-2xl font-bold'> Useful Links</h2>
              <div className="n">
                <div className="n">
                  home
                </div>
                <div className="n">
                  About
                </div>
                <div className="n">
                  Adventures
                </div>
                <div className="n">
                  Blog
                </div>
                <div className="n">
                  Contact
                </div>
              </div>
            </div>
            <div className="d">
              <h2 className='text-2xl font-bold'>Support</h2>
              <div className="h">
                <p>Ask a question</p>
              </div>
              <div className="f">
                <p>Delivery term</p>
              </div>
              <div className="n">
                <p>Carrer</p>
              </div>
            </div>
            <div className="flex  justify-center ">
              <div className="text-center">
                <h2 className='text-2xl font-bold text-white'>Reach us</h2>
                <div className="flex gap-2 justify-center mt-4">
                  <img className='w-[25px] h-[25px]' src="./src/assets/images/location.png" alt="Location Icon" />
                  <p className='text-white'>932 Galvin St. Pompance</p>
                </div>
                <div className="flex gap-2 justify-center mt-2">
                  <img className='w-[25px] h-[25px]' src="./src/assets/images/location.png" alt="Location Icon" />
                  <p className='text-white'>932 Galvin St. Pompance</p>
                </div>
                <div className="flex gap-2 justify-center mt-2">
                  <img className='w-[25px] h-[25px]' src="./src/assets/images/location.png" alt="Location Icon" />
                  <p className='text-white'>932 Galvin St. Pompance</p>
                </div>
              </div>
            </div>

          </div>


        </div>
      </div>


















    </>
  );
}


export default App;

