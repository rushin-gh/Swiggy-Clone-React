import UserCC from "./UserCC";
import { Component } from "react";

const AboutUs = () => {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Know about us</h1>
      <p className="mt-2 mb-6 text-gray-600">
        This is rushikesh dev, developing a react app for learning purpose
      </p>
      <UserCC name={"Vijay"} email={"dummyuser2@gmail.com"} loc={"Latur"} />
    </main>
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
//       <main className="mx-auto max-w-3xl px-4 py-12">
//         <h1 className="text-3xl font-bold text-gray-900">Know about us</h1>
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
