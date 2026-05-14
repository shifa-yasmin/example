import {BrowserRouter ,Routes,Route} from 'react-router-dom'
import Home from './Home';
import { Suspense ,lazy} from 'react';
// import Product from './Product';

const Product =lazy(()=>import("./Product"))
const App = () => {
  return (
    <div>
       <BrowserRouter>
       <Suspense fallback={<h1>...loding</h1>}>
       <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/product" element={<Product/>}/>
       </Routes>
       </Suspense>
       </BrowserRouter>
    </div>
  )
}
export default App