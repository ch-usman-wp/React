export const UserDetails= ({name, isOnline})=>{
    return(
        <div>
            <h1>User Details</h1>
            <h2>{name}</h2>
            <h4>Status: {isOnline}</h4>
            {
                isOnline ? <p style={{color:"green"}}>Online</p> : <p style={{color:"red"}}>Offline</p>
            }
        </div>
    )
}