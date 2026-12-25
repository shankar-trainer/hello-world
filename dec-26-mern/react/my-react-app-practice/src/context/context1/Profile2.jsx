import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile2() {
  const user = useContext(UserContext);

  return (
    <div>
      <h1>Profile2</h1>
      <h1>Name: {user.name}</h1>
      <h2>Age: {user.age}</h2>
    </div>
  );
}

export default Profile2;