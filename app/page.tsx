import React from 'react'
import Image from "next/image";
import Link from 'next/link';

const LandingPage = () => {
  return (
    <>

    <header className='py-2'>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center relative z-1">
            <div className="">
              <img src="/images/logo.png" alt="Previous"  />
            </div>
            <Link href={'/login'} className="px-8 py-2.5 inline-flex font-semibold text-white rounded-xl bg-primary-500 hover:bg-primary-600">Get Started</Link>
        </div>
      </div>
    </header>

    <main className='relative z-1'>
      <section className='py-20'>
        <div className="container mx-auto px-4">
          <div className="text-center space-y-5">
            <h1 className="xl:text-6xl lg:text-4xl text-3xl font-extrabold">The Best AI Tool for<br/><span className="text-primary-500">Music</span></h1>
            <p className="xl:text-2xl md:text-xl text-lg">Create content using the power of AI.</p>

            <Link href="/home" className="px-8 py-2.5 inline-flex font-semibold text-white rounded-xl bg-primary-500 hover:bg-primary-600">Start Generating For Free</Link>

            <p className="">No credit card required. Cancel anytime.</p>
          </div>
        </div>
      </section>
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className='space-y-10'>
            <h2 className="xl:text-5xl lg:text-4xl text-3xl font-bold text-center">Testimonials</h2>

            <div className='flex flex-wrap gap-y-4 -mx-2'>
              <div className='lg:w-1/4 sm:w-1/2 w-full px-2'>
                <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative">
                  <div className="font-bold text-xl mb-2">John Doe</div>
                  <p className="text-primary-400 text-sm">Software Engineer</p>
                  <p className="mt-3">This is the best application I've ever used!</p>
                </div>
              </div>
              <div className='lg:w-1/4 sm:w-1/2 w-full px-2'>
                <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative">
                  <div className="font-bold text-xl mb-2">John Doe</div>
                  <p className="text-primary-400 text-sm">Software Engineer</p>
                  <p className="mt-3">This is the best application I've ever used!</p>
                </div>
              </div>
              <div className='lg:w-1/4 sm:w-1/2 w-full px-2'>
                <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative">
                  <div className="font-bold text-xl mb-2">John Doe</div>
                  <p className="text-primary-400 text-sm">Software Engineer</p>
                  <p className="mt-3">This is the best application I've ever used!</p>
                </div>
              </div>
              <div className='lg:w-1/4 sm:w-1/2 w-full px-2'>
                <div className="h-full md:p-4 p-3 rounded-xl border border-white bg-white/50 backdrop-blur-2xl relative">
                  <div className="font-bold text-xl mb-2">John Doe</div>
                  <p className="text-primary-400 text-sm">Software Engineer</p>
                  <p className="mt-3">This is the best application I've ever used!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer className='pt-5 pb-5 border-t-2 border-white/50 relative z-1'>
      <div className="container mx-auto px-4 text-center">
        <p>&copy; 2025 Atlaschat</p>
      </div>
    </footer>
    </>
  )
}

export default LandingPage