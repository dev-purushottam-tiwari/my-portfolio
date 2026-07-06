import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader">
      <div className="loader-content">

        <div className="loader-logo">
          PT
        </div>

        <h1>Purushottam Tiwari</h1>

        <p>Loading Portfolio...</p>

        <div className="loading-bar">

          <div className="loading-progress"></div>

        </div>

      </div>
    </div>
  );
};

export default Loader;