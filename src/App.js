import './App.css';
import { BrowserRouter } from "react-router-dom";
import AppRoutes from './Routers/AppRoutes';
import Navbar from './Components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <AppRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;