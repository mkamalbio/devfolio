import React from 'react'

const Newsletter = () => {
  return (
    <section className=' py-20'>
      <div className=' bg-white dark:bg-dark/50 shadow-md rounded-lg overflow-hidden'>
        <div className=' max-w-7xl mx-auto p-8 md:p-12'>
          <div className=' grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
        <div>
          <h2 className='text-2xl font-bold mb-2'>Subscribe to My Newsletter</h2>
          <p className=' text-gray-600 dark:text-gray-300'>Get the latest updates on my projects, blog posts, and tech insights delivered straight to your inbox.</p>
        </div>
        <div className=' flex flex-col sm:flex-row gap-4'>
          <input type='email' name='email' id='email' className='border border-gray-300 py-3 px-4 rounded-lg dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-dark focus:outline-transparent dark:text-white flex-1' required />
          <button type='submit' className='bg-primary text-white rounded-lg py-3 px-8 hover:bg-primary/90 transition-colors'>Subscribe</button>
        </div>
      </div>
        </div>
      </div>
    </section>
  )
}

export default Newsletter