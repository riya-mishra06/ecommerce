
const NavBar = () => {
  return (
    <nav className='w-[15%] h-screen bg-zinc-100 flex flex-col items-center pt-5'>
      <a className='py-3 px-5 border rounded border-blue-100 text-blue-300' href="/create">
        Add New Product
      </a>

      <hr className='w-[90%] my-3' />

      <h2 className='text-2xl w-[90%] mb-4'>Category Filter</h2>

      <ul className='w-[80%] space-y-2'>
        <li className='flex items-center'>
          <span className='w-[15px] h-[15px] bg-blue-200 rounded-full mr-3'></span> Cat 1
        </li>

        <li className='flex items-center'>
          <span className='w-[15px] h-[15px] bg-red-200 rounded-full mr-3'></span> Cat 2
        </li>

        <li className='flex items-center'>
          <span className='w-[15px] h-[15px] bg-blue-200 rounded-full mr-3'></span> Cat 3
        </li>
      </ul>
    </nav>
  );
};


export default NavBar