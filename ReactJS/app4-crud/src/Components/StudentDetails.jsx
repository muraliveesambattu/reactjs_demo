import React, { Component } from 'react'

export default class StudentDetails extends Component {
    constructor(props) {
        super(props)

        this.state = {
            userDetails: {
                firstName: "Raghu",
                lastName: "ram"
            }
        }
    }
    changeUserDetails=()=>{
        this.setState({
            userDetails: {
                firstName: "Srinivas",
                lastName: "Kumar"
            }
        })
    }
    render() {
        console.log(this.props);
        return (
            <div>
                <h2>User Details - (From State) </h2>
                <button onClick={this.changeUserDetails}>Change User Details</button>
                <ul>
                    <li>First Name : {this.state.userDetails.firstName}</li>
                    <li>Last Name : {this.state.userDetails.lastName}</li>
                </ul>
         <hr />
                <h2>StudentDetails - (From Props)</h2>
                <button onClick={this.props.changestudentInfo}>Change StudentDetails</button>
                <ul>
                    <li>First Name : {this.props.studentInfo.firstName}</li>
                    <li>Last Name : {this.props.studentInfo.lastName}</li>
                    <li>Email : {this.props.studentInfo.email}</li>
                </ul>
       

                <h2>Employee Details - (From Props)</h2>
                <button onClick={this.props.chaneemployeeInfo}>Change Employee Details </button>
                <ul>
                    <li>First Name : {this.props.employeeInfo.firstName}</li>
                    <li>Last Name : {this.props.employeeInfo.lastName}</li>
                    <li>Email : {this.props.employeeInfo.email}</li>
                </ul>
            </div>
        )
    }
}
