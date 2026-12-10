import React from "react";
import { GITHUB_USER_API } from "../data/constants";

class UserCC extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      login: "",
      location: "",
      bio: "",
    };
  }

  async componentDidMount() {
    const response = await fetch(`${GITHUB_USER_API}/${this.props.username}`);
    const json = await response.json();

    this.setState({
      name: json.name,
      login: json.login,
      location: json.location,
      bio: json.bio,
    });
  }

  render() {
    // console.log(this.props.name + " UserCC render called");

    const { login, name, location, bio } = this.state;

    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">{name}</h2>
        <div className="mt-2 space-y-1 text-gray-600">
          <div>Login : {login}</div>
          <div>Location : {location}</div>
          <div>Bio : {bio}</div>
        </div>
      </div>
    );
  }
}

export default UserCC;
