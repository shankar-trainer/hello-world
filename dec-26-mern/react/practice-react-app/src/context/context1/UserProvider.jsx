import Profile1 from "./Profile1";
import Profile2 from "./Profile2";
import { UserContext } from "./UserContext";

function UserProvider() {
  const user1 = {
    name: "Jack",
    age: 30
  };

  return (
    <UserContext.Provider value={user1}>
      <Profile1 />
      {/* <Profile2 /> */}
    </UserContext.Provider>
  );
}

export default UserProvider;