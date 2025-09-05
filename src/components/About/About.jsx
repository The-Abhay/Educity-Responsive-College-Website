import React from "react";
import "./about.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = ({setPlayState}) => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        {/* <img src={play_icon} alt="" className="play-icon"/> */}
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERCITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repellat
          perferendis sequi amet ab quibusdam quia minus hic perspiciatis sunt
          totam excepturi facilis quod, quam officiis libero ea, rerum, vel
          dolores!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis
          omnis amet asperiores officia exercitationem veritatis iusto
          aspernatur accusantium, facere iste. Natus incidunt, nulla nostrum
          magnam iste eum quia quam et!
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci
          dolorem, reiciendis assumenda, iusto dolor doloremque corrupti culpa
          eaque sapiente sed quaerat nam. Minus necessitatibus illum quod
          dolorum commodi reiciendis eum.
        </p>
      </div>
    </div>
  );
};

export default About;
