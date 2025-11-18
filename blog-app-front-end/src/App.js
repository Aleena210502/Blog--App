import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import CreatePost from './components/CreatePost';
import ViewAll from './components/ViewAll';
import ViewMyPost from './components/ViewMyPost';
import HomeCarousel from './components/HomeCarousel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomeCarousel />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/create' element={<CreatePost />} />
        <Route path='/viewall' element={<ViewAll />} />
        <Route path='/viewmypost' element={<ViewMyPost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
