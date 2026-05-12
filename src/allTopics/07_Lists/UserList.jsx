const UserLists =()=>{
    
    const users =[
        {id:1, name: "John"},
        {id:2,name: "Shivam"},
        {id:3, name:"Jane"},
        {id:4 ,name: "Henry"},
        {id:5 , name:"Sumit"}
    ]
    return(
        <>
        <h1>Learn Lists In react</h1>
        {users.map((user)=>{
            return(
                <div key={user.id} >
                    <h3>{user.name} </h3>
                </div>
            )
        })
        }
        </>
    )
}
export default UserLists;