import React from "react";
import swiggy from "../images/swiggy.webp";
import zomato from "../images/zomato.webp";
import kfc from "../images/kfc.webp";
const Hero = () => {
  return (
    <div className="hero">
      <div className="left">
        <span className="title">TASTE THE BEST KFC CHICKEN</span>
        <p>
          KFC, short for Kentucky Fried Chicken, is a global fast-food chain
          founded by Colonel Harland Sanders in 1930 in Corbin, Kentucky. Famous
          for its “Finger Lickin’ Good” slogan and secret recipe of 11 herbs and
          spices, KFC quickly grew from a small roadside restaurant into one of
          the largest fast-food empires in the world. The brand is recognized by
          its iconic red-and-white chicken bucket and the image of Colonel
          Sanders, which remains its logo. Today, KFC operates in more than 145
          countries with thousands of outlets, serving fried chicken,
          sandwiches, wraps, and sides to millions of customers daily. Owned by
          Yum! Brands, KFC continues to be a symbol of American fast food
          culture and one of the most popular chicken restaurants worldwide.
        </p>
        <div className="btns">
          <button className="btn1">ORDER NOW</button>
          <button className="btn2">KFC CHICKEN</button>
        </div>
        <div className="social">
          <span className="social-1">Also Available On</span>
          <div className="social-icons">
            <img src={swiggy} alt="" />
            <img src={zomato} alt="" />
          </div>
        </div>
      </div>
      <div className="right">
        <img src={kfc} alt="" />
      </div>
    </div>
  );
};

export default Hero;
