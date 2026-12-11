import { useState } from "react";




function CreateAccount({setAccounts}){

    const[name,setName] = useState("");
    const[balance,setBalance] = useState("");
    const[error,setError] = useState("");


       async function handleSubmit(event){
        event.preventDefault();

        if(name.trim() === ""){
            setError("Account holder na required");
            console.log("Account holder must be required")
            return;
        }
        else if(balance <= 0){
            setError("Balance must be greater than zero");
            console.log("Balance must be greater than zero");
            return;
        }

        setError("");

        const account = {
            name:name.trim(),
            balance:Number(balance)
        };

        const response = await fetch(
            "http://localhost:8086/account",
            {
                method:"POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(account)
            }
        );
        
        
        try{
            
            if(!response.ok){
                throw new Error("Account creation failed");
            }

            const data = await response.json();

            setAccounts(previousAccounts => [...previousAccounts,data]);

            console.log(data);
        }
        catch(error){
            setError(error.message);
            console.log(error);
        }

        setName("");
        setBalance("");
        setError("");

    }


    return(
        <div className="create-account-container">
            <h3>Create New Account</h3>

            {error && <p className="form-error">{error}</p>}

            <form onSubmit={handleSubmit} className="create-account-form">
                <div className="form-group">
                    {/*For account holder name */}
                    <label>Acount Holder Name</label>
                    <input type="text" value={name} onChange={(event) => setName(event.target.value)} 
                    placeholder="Enter account holder name"/>
                </div>

                <div className="form-group">
                    <label>Initial Balance</label>
                    <input type="number" value={balance} onChange={(event)=> setBalance(event.target.value)}
                    placeholder="Enter initial balance" />
                </div>

                <button type="submit" className="create-button">Create Account</button>
            </form>

        </div>

        
        
    );

}

export default CreateAccount;

