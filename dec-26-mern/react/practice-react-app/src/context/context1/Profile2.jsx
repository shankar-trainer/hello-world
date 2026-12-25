import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile2() {
  const user = useContext(UserContext);

  return (
    <div className="container border border-success mt-5 w-50 bg-dark text-light">
      <p>Profile2</p>
      <p>Age: {user.age}</p>
      <p>Name: {user.name}</p>
    </div>
  );
}

export default Profile2;