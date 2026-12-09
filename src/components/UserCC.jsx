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
      <div id="user">
        <h2>{name}</h2>
        <div>
          <div>Login : {login}</div>
          <div>Location : {location}</div>
          <div>Bio : {bio}</div>
        </div>
      </div>
    );
  }
}

export default UserCC;
