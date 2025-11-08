import './App.css';
// import Home from './pages/Home';
// import Login from './components/Login';
// import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
// import About from './pages/About';
// import Admin from './pages/Admin';
// import ClientHome from './pages/ClientHome';
// import LoginForm from './pages/Loginform';
// import Counter from './components/Counter';
// import FruitSearchApp from './components/FruitSearchApp.jsx';
// import Reducer from './components/ReducerHook.jsx';
// import ReducerHook from './components/Reducer.jsx';
import AttendanceList from './components/AttendanceList.jsx';
function App(){
  //let name1 ="Shaik"
  // const user={
  //   //name: 'Abdullah',
  //   email:"shaik@gmail.com",
  //   password:"123",
  //   app:{
  //     a:"apple"
  //   }
  
  return(
    <div className='App'>
      <AttendanceList/>
    
      
    {/* <BrowserRouter> */}
      {/* <nav> */}
        {/* <Link to='/home' >Home</Link> */}
        {/* </nav> */}
        {/* <Routes> */}
          {/* <Route path='/home' element={<Home/>}/> */}
          {/* <Route path='/' element={<LoginForm/>}/> */}
          {/* <Route path='/' element={<Counter/>}/> */}
          {/* <Route path='/about' element={<About/>}/> */}
          {/* <Route path='/Admin' element={<Admin/>}/> */}
          {/* <Route path='/Client' element={<ClientHome/>}/> */}
          {/* <Route path='/FruitSearchApp' element={<FruitSearchApp/>}/> */}
          {/* <Route path='/UseReducer' element={<ReducerHook/>}/> */}
        {/* </Routes> */}
        {/* </BrowserRouter> */}

    </div>
  );
}
export default App;