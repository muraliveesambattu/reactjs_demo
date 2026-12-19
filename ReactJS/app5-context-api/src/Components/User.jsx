import React, { Component } from 'react'

export default class User extends Component {
    render() {
        console.log("In User -> ", this.props.message);
        return (
            <div>
                <h2>Welcome to User Component </h2>

                <h2 style={{ color: "red" }}>{this.props.message}</h2>
            </div>
        )
    }
}

// Sending data from Top Most Component to Bottom Most component with props - Props Drill down 