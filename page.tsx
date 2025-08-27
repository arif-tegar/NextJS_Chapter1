import Image from 'next/image';
export default function Home() {
  return (
    <div className=''>
      <header className="bg-[#05433e] text-white py-8 sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center flex-wrap">
          <h1 className="text-white ml-20 text-3xl font-bold">Arif</h1>
          <ul className="text-white flex space-x-4 mr-20">
            <li className="hover:text-b`lack">Home</li>
            <li className="hover:text-black">About</li>
            <li className="hover:text-black">Serviece</li>
            <li className="hover:text-black">Portofolio</li>
            <li className="hover:text-black">Contact</li>
          </ul>
        </nav>
      </header>

      <main className="h-screen bg-[#043f39] flex flex-col md:flex-row items-center px-6 md:px-20 gap-10">
        {/* Bagian Text */}
        <div className="flex-1 text-white space-y-5 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold">I am Arif.</h1>
          <h2 className="text-3xl md:text-5xl text-amber-300">Web |</h2>
          <p className="max-w-md text-gray-300 mx-auto md:mx-0">
            I’m a Proficient man with extensive experience for over 25 years.
            My expertise is to create and design.
          </p>

          <button className="px-6 py-3 border border-yellow-400 text-yellow-300 hover:text-amber-500 hover:border-amber-500 transition">
            Contact Us
          </button>
        </div>

        {/* Bagian Gambar */}
        <div className="flex-1 flex justify-center relative w-full max-w-sm h-80 md:max-w-md md:h-[400px]">
          <Image
            src="/foto smp.png"
            alt="foto random"
            fill
            className="object-cover rounded-lg"
          />
        </div>
      </main>

      {/* Section About Us */}
      <div className="bg-[#05433e] min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-20 gap-10 py-10">
        {/* Bagian Gambar */}
        <div className="relative w-full max-w-sm h-72 md:flex-1 md:h-[400px]">
          <Image
            src="/foto smp.png"
            alt="foto random"
            fill
            className="object-cover rounded-lg"
          />
        </div>

        {/* Bagian Text */}
        <div className="flex-1 flex flex-col space-y-5 text-center md:text-left">
          <p className="text-yellow-400 font-semibold">ABOUT US</p>

          <h1 className="text-white font-bold text-2xl md:text-3xl max-w-md mx-auto md:mx-0">
            My Real Life is up to You? I am a{" "}
            <span className="text-amber-300 font-bold">WordPress Developer</span>
          </h1>

          <p className="text-gray-300 max-w-md mx-auto md:mx-0">
            I’m a Proficient man with extensive experience for over 25 years.
            My expertise is to create and design.
          </p>

          <div>
            <button className="px-6 py-3 border border-yellow-400 text-green-600 bg-yellow-400 rounded-md hover:bg-green-800 hover:text-yellow-200 transition">
              Download
            </button>
          </div>
        </div>
      </div>


      {/*kotak*/}
      <div className="bg-[#05433e] text-white flex justify-center py-10">
        <div className="w-11/12 md:w-4/5 border border-gray-400 p-8 grid grid-cols-1 md:grid-cols-3 gap-8">

          {/*kotak 1*/}
          <div>
            <h3 className="text-yellow-400 font-semibold mb-3">CONTACT NOW</h3>
            <p className="flex items-center gap-2 text-gray-300">example@example.com</p>
            <p className="flex items-center gap-2 text-gray-300">+070 345 678 910</p>
          </div>

          {/*kotak 2*/}
          <div>
            <h3 className="text-yellow-400 font-semibold mb-3">ADDRESS</h3>
            <p className="flex items-center gap-2 text-gray-300">
              123 West 19th Street, Suite 456 New York, NY 123456
            </p>
          </div>

          {/*kotak 3*/}
          <div>

            <h3 className="text-yellow-400 font-semibold mb-3">SOCIAL MEDIA</h3>
            <p className="text-gray-300 mb-3">Also find us on social media below</p>
          </div>
        </div>

      </div>
      {/* End Section About Us */}


      {/* Section Our Service */}
      <div className="min-h-screen bg-[#043f39] flex flex-col justify-center items-center py-20 ">
        <h2 className="font-bold text-3xl text-white">Our Service</h2>

        {/* Kotak */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 max-w-5xl mx-auto">

          <div className="border border-[#05433e] bg-[#05433e] w-[300px] h-[300px] text-center flex flex-col items-center justify-center">
            <h3 className="text-yellow-400 font-semibold text-2xl">Web & Mobile apps</h3>
            <p className="text-gray-300">Lorem ipsum</p>
          </div>

          <div className="borderborder-[#05433e] bg-[#05433e] w-[300px] h-[300px] text-center flex flex-col items-center justify-center">
            <h3 className="text-yellow-400 font-semibold text-2xl">Web & Mobile apps</h3>
            <p className="text-gray-300">Lorem ipsum</p>
          </div>

          <div className="border border-[#05433e] bg-[#05433e] w-[300px] h-[300px] text-center flex flex-col items-center justify-center">
            <h3 className="text-yellow-400 font-semibold text-2xl">SEO Marketing</h3>
            <p className="text-gray-300">Lorem ipsum</p>
          </div>
        </div>
        {/* Kotak */}

      </div>
      {/* End Section Our Service */}


      {/* Footer*/}
      <div className="min-h-screen bg-[#05433e] grid grid-cols-1 md:grid-cols-2 py-20 ">
        <div className="flex-1 flex justify-center ml-20 flex-col space-y-5">
          <h1 className="text-yellow-400 font-semibold">
            OUR STORASI
          </h1>
          <h3 className="text-2xl font-bold text-white">
            Some History of My Life 2009 - 2025
          </h3>
          <p className="text-gray-300 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>


          <div className="flex items-center gap-5">
            <div className="w-20 h-20 relative z-0">
              <Image
                src="/foto smp.png"
                alt="foto random"
                fill

                className="rounded-full"
              />
            </div>

            <div>
              <h2 className="text-yellow-400 font-bold text-xl "> Date Of Brith</h2>
              <p className="text-gray-300"> 25 November 2009</p>
            </div>
          </div>
        </div>


        <div className="bg-[#05433e] min-h-screen flex flex-col justify-center items-center py-10">

          <div className="space-y-6 max-w-2xl">

            <div className="flex gap-6">
              <span className="font-bold text-white w-16">1990</span>
              <p className="text-gray-300">
                Lorem ipsum dolor sit amet.
              </p>
            </div>


            <div className="flex gap-6">
              <span className="font-bold text-white w-16">2000</span>
              <p className="text-gray-300">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>


            <div className="flex gap-6">
              <span className="font-bold text-white w-16">2010</span>
              <p className="text-gray-300">
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>


            <div className="flex gap-6">
              <span className="font-bold text-white w-16">2015</span>
              <p className="text-gray-300">
                Elusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>


            <div className="flex gap-6">
              <span className="font-bold text-white w-16">2019</span>
              <p className="text-gray-300">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco.
              </p>
            </div>
            <button className="px-6 py-3 border border-yellow-400 text-green-600 bg-yellow-400 rounded-md hover:bg-green-800">CV Download</button>
          </div>
        </div>
      </div>

      <div className="bg-[#043f39] flex justify-center py-10">
        <div className="bg-[#05433e] p-20 rounded-lg flex items-center gap-4">
          {/* Judul */}
          <h2 className="text-white font-bold text-lg">Newsletter</h2>

          {/* Input + Button */}
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-md focus:outline-none w-64 bg-white"
          />
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-4 py-2 rounded-md">
            Subscribe
          </button>
        </div>
      </div>






    </div>
  );
}








