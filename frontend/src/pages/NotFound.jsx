import React from 'react'

const NotFound = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen text-center bg-slate-50'>
      <img src="404_NotFound.png" alt="not found" className='max-w-full mb-6 w-96' />
      <h1 className='text-xl font-semibold '>Đi lạc à ní</h1>
      <a href="/" className='inline-block mt-6 px-6 py-3 bg-primary font-medium text-white transition shadow-md rounded-2xl hover:bg-primary-dark'>
        Quay về trang chủ
      </a>
    </div>
  )
}

export default NotFound