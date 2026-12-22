import Address from "./Address";

function User(){
    return(
        <div className="user">
            <h2>User Component</h2>
          <div>id is {user1.id}</div>
          <div>name is {user1.name}</div>
          <div>salary is {user1.salary}</div>
          <Address></Address>
        </div>
    )
}
export default User;

const user1={
    "id":100001,
    "name":"vimla devi",
    "salary":20000
}