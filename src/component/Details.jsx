import NavBar from './NavBar'
import { Link } from 'react-router-dom'

const Details = () => {
  return (
    <>
      <div className='flex h-screen'>

        <NavBar />

        <div className='w-[85%] h-full flex items-center justify-center p-[5%] gap-10 bg-gray-50'>

          {/* Product Image */}
          <img
            src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
            alt=""
            className="w-[300px] p-3 rounded-xl shadow-lg hover:scale-105 transition"
          />

          {/* Content */}
          <div className='Content flex flex-col gap-4'>
            <h1 className='text-3xl font-semibold'>Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops </h1>
            <h1 className='text-2xl font-bold text-green-600'>109.95</h1>
            <p className='text-gray-600 w-[80%]'>
              men's clothing
            </p>

          <div className='flex gap-4'>
              <Link
              to="/"
              className="px-5 py-2 bg-red-500 text-white rounded-lg w-fit hover:bg-green-600 transition"
            >
              Delete
            </Link>
              <Link
              to="/"
              className="px-5 py-2 bg-green-600 text-white rounded-lg w-fit hover:bg-red-500 transition"
            >
              Edit
            </Link>
          </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default Details
