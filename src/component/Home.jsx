import NavBar from './NavBar'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex h-screen">
      <NavBar />
      <div className='w-[85%] h-full p-5 flex flex-wrap gap-5 overflow-y-auto'>
     <Link 
  to="/details/1"
  className='card p-3 border shadow rounded w-[18%] h-[50vh] flex flex-col items-center'
>
  <div
    className="h-[100%] w-full bg-cover bg-center bg-no-repeat rounded-md hover:scale-110 transition"
    style={{
      backgroundImage: "url('https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png')"
    }}
  ></div>

  <h1 className='pt-3 hover:text-blue-400 cursor-pointer text-center'>
    Lorem ipsum dolor sit
  </h1>
</Link>

      </div>
    </div>
  )
}
export default Home;
