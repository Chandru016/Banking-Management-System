import { useState } from "react";

function Deposit({setAccounts}){

    const [id,setId] = useState("");
    const [amount,setAmount] = useState("");
    const [error,setError] = useState("");
    const [depositResult,setDepositResult] = useState(null);

    async function handleSubmit(event){
        event.preventDefault();

        if(id == ""){
            setError("Acocount ID is required");
            return;
        }
        else if(amount === ""){
            setError("Amount can't be empty");
            return;
        }
        else if(Number(amount) < 0){
            setError("Amount must be greater than zero");
            return;
        }

        setError("");

       

        try{
             // Fetch request
             const deposit_response = await fetch(
            `http://localhost:8086/account/${id}/deposit?amount=${amount}`,
                {
                    method: "POST"
                }
            );

            if(!deposit_response.ok){
                throw new Error("Deposit failed");
            }

            // Read JSON response
            const data = await deposit_response.json();
            setDepositResult(data);

            // Update the react state
            setAccounts(previousAccounts => 
                previousAccounts.map(account =>
                    account.id === data.id?data:account
                )
            );

            console.log(data);
            setId("");
            setAmount("");
            setError("");
        }
        catch(error){
            setError(error.message);
            console.log(error);
        }
    
    }



    return(
        <div className="deposit-account-container">
            <div className="deposit-head">
                <h2>IOB Banking</h2>
                <h6>Money Management</h6>
            </div>

            <h2>Deposit Money</h2>

            <form onSubmit={handleSubmit}>
                <div className="account-id">
                    <label>Account ID</label>
                    <input type="text" value={id} onChange={(event) => setId(event.target.value) }
                    placeholder="Enter account ID (e.g. IOB101)"/>
                </div>

                <div className="amount">
                    <label>Deposit Amount(₹)</label>
                    <input type="number" value={amount} onChange={(event)=> setAmount(event.target.value)}
                    placeholder="Enter deposit amount"/>
                </div>
                <button type="submit" className="deposit-button">Deposit money</button>
                {error && <p className="deposit-error">{error}</p>}
                <h3>Deposit Result</h3>


                <div className="deposit-result-container">
                    {depositResult && 
                        <div className="deposit-result">
                            <h5>Account ID: {depositResult.id}</h5>
                            <h5>Account holder name: {depositResult.name}</h5>
                            <h5>Updated Balance: {depositResult.balance}</h5>
                        </div>
                    }
                </div>
            </form>
            
        </div>
    );
}

export default Deposit;



