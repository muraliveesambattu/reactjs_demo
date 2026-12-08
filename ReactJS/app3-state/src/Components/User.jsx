import { Component } from "react";

class User extends Component {

    constructor() {
        super();
        this.state = {
            message: "Welcome to State Object ...",
            person: {
                fname: "Ram",
                lname: "Krishna"
            },
            friends: ["Raghu", "Ram", "Kiran", "Kumar"]
        }
    }
    render() {
        const { message, person, friends } = this.state
        return <>
            <h2>Welcome to User Component !!!</h2>
            <h2>{message}</h2>
            <hr />
            <ul>
                <li>{person.fname}</li>
                <li>{person.lname}</li>
            </ul>
            <hr />
            <ul>
                {friends.map((val) => {
                    return <li>{val}</li>
                })}
            </ul>
        </>
    }
}

export default User