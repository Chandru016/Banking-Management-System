
function AccountDetails(props){
    return (
        <div>
            <h2>Account Holder: {props.name}</h2>
            <p>Balance: {props.balance}</p>
        </div>
    );
}

export default AccountDetails;