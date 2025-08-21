import axios from "axios";
import { useEffect, useState } from "react";
const MoviesComp2 = () => {
  const [productData, setProductData] = useState([]);
  const fetchProductData = async () => {
    const result = await axios.get("https://fooapi.com/api/movies");
    setProductData(result.data.data);
    console.log(result.data.data);
  };
  useEffect(() => {
    fetchProductData();
  }, []);
  return (
    <>
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {productData.map((data, ind) => {
            console.log(data);
            return (
              <div className="col" key={ind}>
                <div className="card shadow-sm">
                   <img className="d-block mx-auto mb-4"
          src={data.poster} alt=""
        width="200" height="300"
        />
                  <div className="card-body">
                    <h2>{data.title}</h2>
                    <p className="card-text">{data.description}</p>
                    <h6>Language: {data.language}</h6>
                    <h6>Director: {data.director}</h6>
                    <h6>Actors: {data.actors}</h6>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Buy {data.boxOffice} $
                        </button>
                      </div>
                      <small className="text-body-secondary">
                        Rating ({data.imdbRating})
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MoviesComp2;
