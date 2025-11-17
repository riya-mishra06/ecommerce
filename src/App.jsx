import Home from './component/Home';
import { Route, Routes } from 'react-router-dom';
import Details from './component/Details';

const App = () => {
  return (
   
<>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='details/1' element={<Details/>}/>
</Routes>
</>

  )
}

export default App;