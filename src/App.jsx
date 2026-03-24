import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';
import Alert from './components/Alert';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  const [mode, setDarkMode] = useState('light'); // Whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=>{
      setAlert(null);
    },2000);
  }

  const toggleMode = () => {
    if(mode==='dark'){
      setDarkMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
    }
    else{
      setDarkMode('dark');
      document.body.style.backgroundColor = '#113233';
      showAlert("Dark mode has been enabled","success");
    }
  }
    


  return (
    <>
    {/* <Navbar title="TextUtils" aboutText="About TextUtils"/> */}
    <Router>
    <Navbar title="TextUtils" aboutText="About" mode={mode} toggleMode={toggleMode}/>
    <Alert alert={alert}/>
    <div className="container my-3">
    {/* <Textform showAlert={showAlert} heading="Enter the text to analyze below" mode={mode}/> */}
    <Routes>
    {/* /users --> Component 1
    /users/home--> component 2 here component 1 will be randered if exact is not used*/}
      <Route exact path="/about" element={<About/>}/>
      <Route exact path="/" element={<Textform showAlert={showAlert} heading="Enter the text to analyze below" mode={mode}/>}/>
    </Routes>
    
    </div>
    </Router>
    </>
  )
}

export default App
