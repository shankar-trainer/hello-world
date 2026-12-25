import { AgeComponent } from "./context/age/AgeComponent"
import { AgeProvider } from "./context/age/AgeProvider"
import Profile1 from "./context/context1/Profile1"
import Profile2 from "./context/context1/Profile2"
import { UserContext } from "./context/context1/UserContext"
import { Students } from "./fetch/Students"
import { Students_axios } from "./fetch/Students_axios"
import { Timer1 } from "./ref/Timer1"
import { Timer2 } from "./ref/Timer2"

export const App = () => {
  const user = {
    name: "John",
    age: 25
  };

  return (
    <div>
      {/* <div className="border bg-info text-primary p-5 m-5">
            <h1> hello world</h1>
      </div> */}
      {/* <Timer1></Timer1> */}
      {/* <Timer2></Timer2> */}
      {/* <Students></Students> */}

      {/* <Students_axios></Students_axios> */}
      
      {/* <AgeProvider>
        <AgeComponent></AgeComponent>
      </AgeProvider> */}

      <UserContext.Provider value={user}>
        <Profile1></Profile1>
        <Profile2></Profile2>
      </UserContext.Provider>
    </div>
  )
}


