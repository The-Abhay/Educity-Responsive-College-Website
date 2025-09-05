import React, { useRef } from "react";
import "./testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {


    const slider = useRef();
    let tx = 0;
   

const slideForward = () => {
     if(tx > -50){
        tx -=25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;

}
const slideBackward = () => {
      if(tx < 0){
        tx +=25;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
    
}
  return (
    <div className="testimonials">
      <img src={next_icon} alt="" className="next-btn" onClick={slideForward}/>
      <img src={back_icon} alt="" className="back-btn" onClick={slideBackward} />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="" />
                <div>
                  <h3>Soniya Dube</h3>
                  <span>pune, INDIA</span>
                </div>
              </div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Dolores, eos rem dicta a, nobis quidem impedit officiis alias
                soluta ex consequatur ea facilis id minus quibusdam dolore,
                voluptate temporibus? Nobis!
              </p>
            </div>
          </li>
            <li>
                <div className="slide">
                <div className="user-info">
                    <img src={user_2} alt="" />
                    <div>
                    <h3>Ravi Kumar</h3>
                    <span>Delhi, INDIA</span>
                    </div>
                </div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dolores, eos rem dicta a, nobis quidem impedit officiis alias
                    soluta ex consequatur ea facilis id minus quibusdam dolore,
                    voluptate temporibus? Nobis!
                </p>
                </div>
            </li>
            <li>
                <div className="slide">
                <div className="user-info">
                    <img src={user_3} alt="" />
                    <div>
                    <h3>Priya Sharma</h3>
                    <span>Mumbai, INDIA</span>
                    </div>
                </div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dolores, eos rem dicta a, nobis quidem impedit officiis alias
                    soluta ex consequatur ea facilis id minus quibusdam dolore,
                    voluptate temporibus? Nobis!
                </p>
                </div>
            </li>
            <li>
                <div className="slide">
                <div className="user-info">
                    <img src={user_4} alt="" />
                    <div>
                    <h3>Rahul Verma</h3>
                    <span>Kolkata, INDIA</span>
                    </div>
                </div>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Dolores, eos rem dicta a, nobis quidem impedit officiis alias
                    soluta ex consequatur ea facilis id minus quibusdam dolore,
                    voluptate temporibus? Nobis!
                </p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
