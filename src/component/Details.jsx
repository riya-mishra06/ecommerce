import NavBar from './NavBar'

const Details = () => {
  return (
    <div className='flex h-screen'>

      <NavBar />

      <div className='w-[85%] h-full p-5 bg-red-300'>
        <h1 className='text-3xl font-bold mb-5'>Product Details</h1>

        {/* Product content here */}
        <div className="w-full h-[300px] bg-white shadow rounded p-5">
          {/* More details */}
        </div>
      </div>

    </div>
  )
}

export default Details
