import { useState } from "react";

import Accounts from "./Accounts";
import "./App.css";
import CreateAccount from "./CreateAccount";
import Deposit from "./Deposit"



function App(){

  const [accounts,setAccounts] = useState([]);
  return (

    <div>
      
      <CreateAccount  setAccounts={setAccounts}/>
      <Deposit  setAccounts={setAccounts}/>
      <Accounts  accounts={accounts} setAccounts={setAccounts}/>
      
    </div>

  );
}

export default App;



