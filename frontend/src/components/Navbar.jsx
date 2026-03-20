import React from "react";
function Navbar() {
  return (
    <nav className="navbar navbar-expand-md theme-color fixed-top z-4">
      <div className="container-fluid">

        <a className="navbar-brand d-flex align-items-center">
          <img id="logo" src="" alt="Logo" />
          <h2 className="ms-2 mb-0 fs-3 text-black"><strong>MyMaps</strong></h2>
        </a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav me-auto">
            <li className="nav-item"><a className="nav-link">Catalogue</a></li>
            <li className="nav-item"><a className="nav-link">Metiers</a></li>
            <li className="nav-item"><a className="nav-link">Administration</a></li>
          </ul>

          <ul className="navbar-nav ms-auto">
            <li id="btn-profil" className="nav-item"> <a href="#">
              <span className="material-symbols-outlined" style={{fontSize: "4vh", color: "green"}}>
                account_circle
              </span>
            </a></li>
          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;