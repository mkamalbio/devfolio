import Link from 'next/link'
import React from 'react'
import {FaGithub, FaLinkedinIn, FaTwitter} from "react-icons/fa"

const Footer = () => {
  return (
    <div className=' bg-white dark:bg-dark border-t border-gray-300 dark:border-gray-800 py-12'>
        <div className=' max-w-7xl mx-auto px-4 md:px-6 lg:px-8'>
            <div className=' flex flex-col md:flex-row items-center justify-between'>
            <div>
                <Link href="/" className=' text-2xl font-bold text-primary'>Devfolio&trade;</Link>
                <p className=' text-sm text-secondary'>©️{new Date().getFullYear()} Devfolio. All rights reserved.</p>
            </div>
            <div className=' flex gap-6 mt-5 md:mt-0'>
                <a href='https://github.com' className=' text-gray-600 dark:text-gray-300 hover:text-primary transition-colors'>
                <FaGithub className=' size-8' />
                </a>
                <a href='https://github.com' className=' text-gray-600 dark:text-gray-300 hover:text-primary transition-colors'>
                <FaLinkedinIn className=' size-8' />
                </a>
                <a href='https://github.com' className=' text-gray-600 dark:text-gray-300 hover:text-primary transition-colors'>
                <FaTwitter className=' size-8' />
                </a>

            </div>
        </div>
        </div>
    </div>
  )
}

export default Footer