import { useEffect, useState } from "react";
import "./App.css";



function Accounts({accounts,setAccounts}){
    // Create an accounts state with an empty array as the initial value
  
    const [present,setPresent] = useState(false);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");




    useEffect(() =>{
        fetch("http://localhost:8086/getAll")
        .then( response => {
            if(!response.ok){
                throw new Error("Failed to fetch accounts");
            }
            return response.json();
        })
        .then( data => setAccounts(data))
        .catch(error => setError(error.message) )
        .finally(() => setLoading(false));
    }, []);

    if(present == false && accounts.length !=0){
        console.log(accounts);
        setPresent(true);
    }
   

return (
    <>
        {error && <p style={{ color: "red" }}>{error}</p>}

        {loading && <p>Loading Accounts...</p>}

        <div className="account-container">
            <h2 className="accounts-title">Bank Accounts</h2>

            {accounts.length === 0 && !loading && !error && (
                <p>No accounts found!</p>
            )}

            {accounts.map(data => (
                <div className="account-card" key={data.id}>

                    <div className="account-details">
                        <h4>ID: {data.id}</h4>
                        <h4>Name: {data.name}</h4>

                        <h4>
                            Balance: {Number(data.balance).toLocaleString("en-IN", {
                                style: "currency",
                                currency: "INR"
                            })}
                        </h4>

                        <h4>
                            Created Date: {new Date(data.createdDate).toLocaleString()}
                        </h4>
                    </div>

                    {Array.isArray(data.transactionType) &&
                     data.transactionType.length > 0 ? (

                        <div className="transaction-history">
                            <h5>Transaction History:</h5>

                            {data.transactionType.map(transaction => (
                                <div
                                    className="transaction-card"
                                    key={transaction.id}
                                >
                                    <h6>
                                        Amount: {Number(transaction.amount).toLocaleString("en-IN", {
                                            style: "currency",
                                            currency: "INR"
                                        })}
                                    </h6>

                                    <h6 className={`transaction-type ${transaction.type.toLowerCase()}`}>
                                        Type: {transaction.type}
                                    </h6>

                                    <h6>Message: {transaction.message}</h6>

                                    <h6>
                                        Date: {new Date(transaction.date).toLocaleString()}
                                    </h6>
                                </div>
                            ))}
                        </div>

                    ) : (
                        <p>No transactions yet</p>
                    )}

                </div>
            ))}
        </div>
    </>
);
}

export default Accounts;

