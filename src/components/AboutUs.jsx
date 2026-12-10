import UserCC from "./UserCC";
import { Component } from "react";

const AboutUs = () => {
  return (
    <div id="about-us-page">
      <h3>Know about us</h3>
      <div>
        This is rushikesh dev, developing a react app for learning purpose
      </div>
      <UserCC name={"Vijay"} email={"dummyuser2@gmail.com"} loc={"Latur"} />
    </div>
  );
};

// class AboutUs extends Component {
//   constructor(props) {
//     super(props);

//     console.log("About us constructor called");
//   }

//   componentDidMount() {
//     console.log("About us ComponentDidMount called");
//   }

//   render() {
//     console.log("Aboutus render called");

//     return (
//       <div id="about-us-page">
//         <h3>Know about us</h3>
//         <div>
//           This is rushikesh dev, developing a react app for learning purpose
//         </div>
//         <UserCC username={"rushin-gh"} />
//         <UserCC username={"akshaymarch7"} />
//       </div>
//     );
//   }
// }

export default AboutUs;
