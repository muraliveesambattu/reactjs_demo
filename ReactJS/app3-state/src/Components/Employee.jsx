import { Component } from "react";

class Employee extends Component {
    constructor() {
        super();
        this.state = {
            welcomeMessage: "He is An Employee ..",
            employeeInfo: {
                fname: "Raghu",
                lname: "Ram",
                email: "raghuram@gmail.com"
            },
            projects: ["ECommerse Project", "Inventory Project", "CRM Project "]

        }
    }

    changeMessage = () => {
        this.setState({ welcomeMessage: "He is Learning Javascript & ReactJS !!!" })
    }

    changeEmployeeDetails = () => {
        this.setState({
            employeeInfo: {
                fname: "Murali",
                lname: "Krishna",
                email: "murali@gmail.com"
            }
        })
    }

    changeArrayValues=()=>{
        this.setState({projects:[
            "Project 1",
            "Project 2",
            "Project 3"
        ]})
    }

    render() {
        const { welcomeMessage, projects } = this.state
        const { fname, lname, email } = this.state.employeeInfo
        return <>
            <h2>Welcome to Employee Component !!!</h2>
            <button onClick={this.changeMessage}>Change Message</button>
            <h2>{welcomeMessage}</h2>

            <button onClick={this.changeEmployeeDetails}>Change Details</button>
            <ul>
                <li>{fname}</li>
                <li>{lname}</li>
                <li>{email}</li>
            </ul>

            <ul>
                {/* {projects.map((project)=>{
                    return <li>{project}</li>
                })} */}
                <button onClick={this.changeArrayValues}>Change Array</button>
                {projects.map((val) => <li>{val}</li>)}
            </ul>
        </>
    }
}

export default Employee