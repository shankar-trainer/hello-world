in App.jsx
const user = {
  name: "John",
  age: 25
};

return (
  <UserContext.Provider value={user}>
    <Profile />
  </UserContext.Provider>
);