import { blogs } from '@/content/blogs'
import Link from 'next/link'
import React from 'react'
import { FaCalendarAlt, FaClock } from 'react-icons/fa'

const Blogs = () => {
  return (
    <div className=' py-20'>
        <div className=' max-w-7xl mx-auto px-4 md:px-6 lg:px-8'>
            <h2 className=' text-3xl font-bold text-center mb-12'>Latest  Blog Posts</h2>
        <div className=' grid grid-cols-1 md:grid-cols-3 gap-8'>
            {blogs.map((blog) => (
                <article key={blog.slug} className=' bg-white dark:bg-dark/50 shadow-md rounded-lg p-6'>
                    <Link href={`/blogs/${blog.slug}`}>
                    <h3 className=' text-xl font-semibold mb-2 hover:text-primary transition-colors'>{blog.title}</h3>
                    </Link>
                    <p className=' text-gray-600 dark:text-gray-300 mb-4'>{blog.excerpt}</p>
                    <div className=' flex items-center gap-4'>
                        <span className=' flex gap-2 items-center'>
                            <FaCalendarAlt className=' size-4' />{new Date(blog.date).toLocaleDateString()}
                        </span>
                        <span className=' flex gap-2 items-center'>
                            <FaClock className=' size-4' />{blog.readTime}
                        </span>
                    </div>
                </article>
            ))}
        </div>
        <div className=' flex items-center justify-center my-10'>
            <div>
                <Link href="/blogs" className=' bg-primary text-white py-3 px-10 rounded-lg hover:bg-primary/90 transition-colors inline-block'>View All Posts</Link>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Blogs