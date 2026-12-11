import AccountDetails from "./AccountDetails";
import { useState } from "react";



{/*
    
const account =[
  {id:196,name:"Priya",balance:9600},
  {id:197,name:"Chandru",balance:9700},
  {id:198,name:"PriyaChan",balance:9800}
];

const name = account.map(data => data.name);
console.log(name);


const num=[10,"Priya",true,96.00]; 
console.log(num); 

// Map() concept
function App()
{
  
const accounts =[
  {id:196,name:"Priya",balance:9800},
  {id:197,name:"Chandru",balance:9700},
  {id:198,name:"Antony",balance:9900},
  {id:420,name:"Perumal",balance:9600}
];
//accounts.map(data => data.name)

const [name,setName] = useState("");
const [balance,setBalance] = useState("");
const [msg,setMsg] = useState("");
const [searchName,setSearchName] = useState("");
const[submitted,setSubmitted] = useState(false);


function handleDeposit(){
  event.preventDefault();


  if(balance === ""){
    setMsg("Please enter a deposit amount");
    setSubmitted(false);
    return;
  }
  if(balance < 0){
    setMsg("Amount cannot be negative");
    setSubmitted(false);
    return;
  }
  if(balance == 0){
    setMsg("Amount must be greater than zero");
    setSubmitted(false);
    return;
  }


  setBalance(balance => Number(balance) + 1000);
  setSubmitted(false);
  setMsg("");
  console.log(balance);
}

function formDeposit(event){
  event.preventDefault();

  if(name.trim() === ""){
    setMsg("Account holder name is required");
    setSubmitted(false);
    return;
  }
  if(balance === ""){
    setMsg("Please enter a deposit amount");
    setSubmitted(false);
    return;
  }
  if(Number(balance) < 0){
    setMsg("Amount cannot be negative");
    setSubmitted(false);
    return;
  }
  if(Number(balance) == 0){
    setMsg("Amount must be greater than zero");
    setSubmitted(false);
    return;
  }

  setSubmitted(true);
  setMsg("Form submitted successfully");
}



return (
  <form onSubmit={formDeposit} >
    <h1 className="banking-title">Banking Application</h1>
    <div>
      <input type="text" placeholder="account holder name" value={name}
       onChange={(event) => {
        setName(event.target.value);
        setMsg("")}} /> <br />
       
       <input type="number" placeholder="depsoit amount" value={balance} 
       onChange={(event)=> {
        setBalance(event.target.value);
        setMsg("");
        }} /> <br />

      <button type="button" onClick={handleDeposit}>deposit 1000</button> <br />
      <button type="submit">Submit</button>

       {submitted && <AccountDetails  name={name} balance={balance}/> }
      
      {msg && <p>{msg}</p>}


      {
        accounts.map(data => (
          <AccountDetails key={data.id} name={data.name} balance={data.balance} />
        ))
      }
        
    </div>

  </form>
)

} */}





const account =[
  {id:196,name:"Priya",balance:9600},
  {id:197,name:"Chandru",balance:9700},
  {id:198,name:"PriyaChan",balance:9800}
];

const name = account.map(data => data.name);
console.log(name);

{/*}
const num=[10,"Priya",true,96.00]; 
console.log(num); */}

// Map() concept
function App()
{
  
const accounts =[
  {id:196,name:"Priya",balance:9600},
  {id:197,name:"Chandru",balance:9700},
  {id:198,name:"Antony",balance:9800},
  {id:420,name:"Perumal",balance:9900}
];
//accounts.map(data => data.name)


// Sort
return (
  <div>
    {
      accounts.sort((a,b) => b.balance - a.balance)
      .map(data => (
        <AccountDetails name={data.name} balance={data.balance}/>
      ))
    }
  </div>
)

// Filter
return (
  <div>
    {
      accounts.filter(data => data.balance >=9700)
      .map(data =>(
        <AccountDetails name={data.name} 
        balance={data.balance} />
      ))
    }
  </div>
)


return (
  <div>
    {
      accounts.map( data => (
        <AccountDetails  name={data.name}
        balance={data.balance}/>
      ))
    }
  </div>
)
}


// Using seacrch bar in website page find the existing account
return (
  <div>
    <input type="search" placeholder="search account holder" value={searchName} 
      onChange={(event) => setSearchName(event.target.value)}/><br />
    {
      accounts.filter( data =>

        data.name.toLowerCase().includes(searchName.toLowerCase())
      )
      .map(data => 
        <AccountDetails key={data.id} name={data.name} balance={data.balance}/>
      )
    }
  </div>
)

export default App;


{/*
function App(){
  const [balance,setBalance] = useState(5000);
  const[message,setMessage] = useState("");


  function deposit(){
    setBalance(balance + 1000);
    setMessage("Deposit Successful");
  }

  return (
    <div>
      <h1>Banking Application</h1>
    <p>Balance: {balance}</p>
    <button onClick={deposit}>Deposit 1000</button>
    {message && <p>{message}</p>}  

    
     <AccountDetails name="Priya" balance={9000}/>
      <AccountDetails name="Chandru" balance={6000}/> 
      
    </div> 

  ); 

  const [name,setName] = useState("");
  const [amount,setAmount] = useState(""); 
  const [msg,setMsg] = useState("");

  function handleDeposit(){
    event.preventDefault();
    if(amount === ""){
      setMsg("Please enter a deposit amount");
      return ;
    }
    if(Number(amount) <=0){
      setMsg("Amount cannot be negative , must be greater than zero");
      return ;
    }
    setMsg("Amount deposited successfully: "+amount);
    console.log(amount);
  }
  
  function formDeposit(event){
    event.preventDefault();
    handleDeposit();
    console.log(name,": ",amount);
    console.log("Form Submitted");
  }




return(
  <div>
    {
      accounts.map(data => (
        <div key={data.id}>
          <h3>{data.name}</h3>
          <p>{data.balance}</p>
        </div>
       )
      )
    }
  </div>
);
}

  return(
    <div>
      <h1>Banking Application</h1>
      
      <input type="text" placeholder="Enter account holder name" value={name} 
      onChange={(event)=>setName(event.target.value)}/> <br/>
      
      <input type="number" placeholder="Enter deposit amount" value={amount} 
        onChange={(event)=> {
          setAmount(event.target.value);
          setMsg("");
        }}  /> <br/>
      <button onClick={handleDeposit}>Deposit</button>
      

      <p>Account Holder: {name}</p> 
      <p>Deposit Amount: {amount}</p>
      {msg && <p>{msg}</p>}

      
      <form onSubmit={formDeposit}>
        <input type="text" placeholder="name" value={name} onChange={(event)=>setName(event.target.value)} /><br />
        <input type="number"placeholder="amount" value={amount} onChange={(event)=>setAmount(event.target.value)}/><br />
        <button type="submit">Deposit</button>
      </form>
      
    </div>

  );

}
*/}
