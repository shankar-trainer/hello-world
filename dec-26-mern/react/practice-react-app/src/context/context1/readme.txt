in App.jsx

const user = {
  name: "John",
  age: 25
};

return (
    <UserContext.Provider value={user}>
        <Profile1></Profile1>
        <Profile2></Profile2>
    </UserContext.Provider>
);
    above will take John and age 25  that is added in App.jsx
-------------------------------------------------------------------
      <UserProvider>
       </UserProvider>

  This will take the user1 added in UserProvider 

  In useContext 

    First create context with CreateContext 
    then Add in Provider with useConetxt  
    Now Provider can be used in two ways  in App.jsx
            Either 

            <Provider>
              <Child>
            </Provider> 

            or 
            <Context.Provider value=>
              <Child>
            <Context.Provider>
            