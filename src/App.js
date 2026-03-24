import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom';
import Signup from './component/Signup';
import Signin from './component/Signin';
import AddGenre from './component/AddGenre';
import GetGenre from './component/GetGenre';
import MpesaPayment from './component/MpesaPayment';
import AboutUs from './component/Aboutus';
import ContactUs from './component/Contactus';

function App() {
  return (
    <Router>
    <div className="App">
      <div className="App-header">
        <h1 className='text-danger'>Genres</h1>
        </div>
        {/* Links to connect the routes */}
        <nav>
          <Link to='/signup'  className='btn btn-outline-primary ms-2'>Signup</Link>
          <Link to='/signin'className='btn btn-outline-primary ms-2'>Signin</Link>
          <Link to='/addgenre' className='btn btn-outline-primary ms-2'>AddGenre</Link>
          <Link to='/' className='btn btn-outline-primary ms-2'>GetGenre </Link>
          <Link to='/aboutus' className='btn btn-outline-primary ms-2'>AboutUs</Link>
          <Link to='/contactus' className='btn btn-outline-primary'>ContactUs</Link>
        </nav>


          {/* Routing the components */}
          <Routes>
            <Route path='/signup' element={<Signup/>}/>
            <Route path='/signin' element={<Signin/>}/>
            <Route path='/addgenre' element={<AddGenre/>}/>
            <Route path='/' element={<GetGenre/>}/>
            <Route path='/makepayment' element={<MpesaPayment/>}/>
            <Route path='/aboutus' element={<AboutUs/>}/>
            <Route path='/contactus' element={<ContactUs/>}/>
            
          </Routes>
    </div>
    </Router>
  );
}

export default App;
