import Profile1 from "./Profile1";
import Profile2 from "./Profile2";
import { UserContext } from "./UserContext";

function UserProvider() {
  const user = {
    name: "John",
    age: 25
  };

  return (
    <UserContext.Provider value={user}>
      <Profile1 />
      <Profile2 />
    </UserContext.Provider>
  );
}

export default UserProvider;