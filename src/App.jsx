import { Link, Outlet } from 'react-router-dom';


function App() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start">
      <header className="w-full relative flex items-center justify-between p-8">
        <h1 className="text-2xl">Logo</h1>
        <nav>
          <ul className="flex gap-4">
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

export default App
