import { useState } from "react";

const login = () => {

   const [userName, setUserName] = useState("");
   const [password, setPassword] = useState("");

   const handlesubmit= (e) => {
       e.prevenDefault();
       const LogininDataPacket={
        userName: userName,
        password: password,
       };

       console.log("Login Successfull" , LoginDataPacket);
   };



  return (
   <>
      <form onsubmit= {handelSubmit}>
        <input type="text" 
               name="userName" 
               value={username} 
               placeholder="Enter Your Name" 
               className="boder"
        />

         <input type="password" 
           name="userPassword"
           value={userPassword}
           placeholder="Enter Your password"
           className="boder"
            />
      </form>

    <div>login</div>
   </>
  )
}

export default login;