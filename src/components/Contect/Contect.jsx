import React from "react";
import "./contect.css";
import msg_icon from "../../assets/msg-icon.png";
import mail_icon from "../../assets/mail-icon.png";
import phone_icon from "../../assets/phone-icon.png";
import location_icon from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";

const Contect = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "7a047763-fa48-4949-bbc3-dc932ad89228");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className="contect">
      <div className="contect-cal">
        <h3>
          Send us a message <img src={msg_icon} alt="" />
        </h3>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam
          nesciunt commodi perspiciatis animi architecto sit tenetur facere
          dicta dolores! Saepe, maiores cumque dolorum laudantium beatae dolore?
          Repellat consequuntur necessitatibus iusto?
        </p>
        <ul>
          <li>
            <img src={mail_icon} alt="" /> abcd123@gmail.com
          </li>
          <li>
            <img src={phone_icon} alt="" />
            +91 1234567890
          </li>
          <li>
            <img src={location_icon} alt="" />
            0112 Massachusetts Ave, Cambridge <br />
            MA 01234, United States of America
          </li>
        </ul>
      </div>
      <div className="contect-cal">
        <form action="" onSubmit={onSubmit}>
          <label htmlFor="">Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
          <label htmlFor="">Phone Number </label>
          <input
            type="num"
            name="phone "
            placeholder="Enter youre mobile number "
            required
          />
          <label htmlFor="">Write your messages here</label>
          <textarea
            name="message"
            rows={6}
            placeholder="Enter your message"
            required
          ></textarea>
          <button type="submit" className="btn dark-btn">
            Submit now
            <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contect;
