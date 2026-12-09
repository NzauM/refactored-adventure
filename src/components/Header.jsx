import React from "react";
import { Link } from "react-router";

function Header() {
  return (
    <header>
      <h1>
        Plantsy
        <span className="logo" role="img">
          🌱
        </span>
      </h1>
      <Link to={'/home'}>HOME</Link> <br />
      <Link to={'/plants'}>VIEW PLANTS</Link> <br />
      <Link to={'/addplant'}>ADD NEW PLANT</Link>
    </header>
  );
}

export default Header;
