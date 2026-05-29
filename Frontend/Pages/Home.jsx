import "./Home.css";

import { Link } from "react-router-dom";

function Home() {

  return (

    <div className="home">

      <div className="overlay">

        <h1>
          Welcome To Shop
        </h1>

        <p>
          Best Fashion Products Available Here
        </p>

        <Link to="/Products">

          <button>
            Shop Now
          </button>

        </Link>

      </div>

    </div>

  );
}

export default Home;