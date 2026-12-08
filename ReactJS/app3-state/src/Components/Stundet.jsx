import { Component } from "react";

class Student extends Component {
    constructor() {
        super();
        this.state = {
            info: "This student is Learning Javascript & ReactJS ",
            personDetails: {
                fname: "Murali",
                lname: "Krishna"
            }
        }
    }
    render() {
        var otherInfo = "A Random values ..";
        var personInfo = {
            fname: "Raghu",
            lname: "Ram"
        }
        const { info } = this.state
        return <>
            <h2>Welcome to Student Component !!</h2>
            <button onClick={() => { this.setState({ info: "The Message is Chnaged by Click Event !!!" }) }}>Change Info</button>
            <h2>{info}</h2>
            <h3 onClick={() => { document.querySelector("h3").innerHTML = "This Content Changed by querySelector" }}>{otherInfo}</h3>

            <button style={{ width: "200px" }} onClick={() => { this.setState({ personDetails: { fname: "Ram", lname: "Kumar" } }) }}>Change Details</button>
            <ul>
                <li>{this.state.personDetails.fname}</li>
                <li>{this.state.personDetails.lname}</li>
            </ul>

            <button onClick={() => {
                document.getElementById("fname").innerHTML = "Sam"
                document.getElementById("lname").innerHTML = "Kumar"
            }}>
                Change Person Info
            </button>
            <ul>
                <li id="fname">{personInfo.fname}</li>
                <li id="lname">{personInfo.lname}</li>
            </ul>
        </>
    }
}

export default Student