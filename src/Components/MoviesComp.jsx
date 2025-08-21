import axios from "axios";
import { useEffect, useState } from "react";
const MoviesComp = () => {
  const [productData, setProductData] = useState({
    title: "Initial Title",
    plot:"Quickly design and customize responsive mobile-first sites with Bootstrap, the world’s most popular front-end open source toolkit, featuring Sass variables and mixins, responsive grid system, extensive prebuilt components, and powerful JavaScript plugins.",
    poster:"https://m.media-amazon.com/images/M/MV5BM2FiMzJiMTYtY2RiNS00Y2ExLWJkMTYtNzJhMmZmMDlhMDQzXkEyXkFqcGdeQXVyNDI3NjU1NzQ@._V1_SX300.jpg",
    year:"2009",
    writer:"",
    actors:"",
    boxOffice:"",
    rated:"",
    language:"",
    });
  const fetchProductData = async () => {
    const result = await axios.get("https://fooapi.com/api/movies/rand");
    setProductData({
      title:result.data.data.title,
      plot:result.data.data.plot,
      poster:result.data.data.poster,
      year:result.data.data.year,
      writer:result.data.data.writer,
      actors:result.data.data.actors,
      boxOffice:result.data.data.boxOffice,
      rated:result.data.data.rated,
      language:result.data.data.language,



    });
    console.log(result.data.data);
  };
  useEffect(() => {
    fetchProductData();
  }, []);
  return (
    <>
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {/* {productData.map((data, index) => {
            console.log(data.data); */}
            {/* return ( */}
              <div className="col" >
                <div className="card shadow-sm">
                  <div className="card-body">
                    <img className="d-block mx-auto mb-4"
                    src={productData.poster} width="200px" height="200px"/>
                    <h2>{productData.title}</h2>
                    <p className="card-text">{productData.language}</p>
                    <h6>Year: {productData.year}</h6>
                    <h6>Writer: {productData.writer}</h6>
                    <h6>Actors: {productData.actors}</h6>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Buy {productData.boxOffice} 
                        </button>
                      </div>
                      <small className="text-body-secondary">
                        Rating ({productData.rated})
                      </small>

                    </div>
                  </div>
                </div>
                
              </div>
            {/* ); */}
          {/* })} */}
        </div>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <button type="button" className="btn btn-primary btn-lg px-4 gap-3" fdprocessedid="4zcqyn" onClick={fetchProductData}>Next Movie</button>
</div>
      </div>
    </>
  );
};

export default MoviesComp;
