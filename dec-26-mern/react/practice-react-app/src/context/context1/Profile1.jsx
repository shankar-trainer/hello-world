import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile1() {
  const user = useContext(UserContext);

  return (
    <div className="container border border-success mt-5 w-50">
      <p>Profile1</p>
      <p>Age: {user.age}</p>
      <p>Name: {user.name}</p>
    </div>
  );
}

export default Profile1;
