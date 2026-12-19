import React, { Component } from 'react'
import UserForm from './UserForm'

export default class UserManagement extends Component {
    constructor(props) {
        super(props)

        this.state = {
            users: [],
            user: {
                firstname: "",
                lastname: "",
                email: ""
            },
            isEdit: false
        }
    }
    getUsers = () => {
        fetch("http://localhost:3000/users").then((response) => {
            return response.json()
        }).then((data) => {
            console.log(data);
            this.setState({ users: data, isEdit: false })
        })
    }
    handleOnChange = (event) => {
        const newUser = { ...this.state.user };
        newUser[event.target.name] = event.target.value;
        this.setState({ user: newUser })
    }
    handleSubmit = () => {
        fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(this.state.user)
        }).then(() => {
            this.getUsers();
            this.handleClearForm()
        })
    }
    handleClearForm = () => {
        this.setState({
            user: {
                firstname: "",
                lastname: "",
                email: ""
            }
        })
    }
    handleDeleteUser = (user) => {
        console.log(user);
        fetch("http://localhost:3000/users/" + user.id, {
            method: "DELETE"
        }).then(() => {
            this.getUsers();
        })
    }
    handleEditUser = (usr) => {
        this.setState({ user: usr, isEdit: true })
    }
    handleUpdate = () => {
        fetch("http://localhost:3000/users/" + this.state.user.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(this.state.user)
        }).then(() => {
            this.getUsers();
            this.handleClearForm()
        })
    }
    render() {
        return (
            <div>
                <h2>Welcome to UserManagement Component</h2>
                {/* <button onClick={this.getUsers}>Get Users</button> */}
                <UserForm isEdit={this.state.isEdit} user={this.state.user} handleOnChange={this.handleOnChange} handleSubmit={this.handleSubmit} handleUpdate={this.handleUpdate} />
                <table border={1}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.users.map((user, i) =>
                            <tr key={i}>
                                <td>{user.id}</td>
                                <td>{user.firstname}</td>
                                <td>{user.lastname}</td>
                                <td>{user.email}</td>
                                <td>
                                    <button onClick={() => { this.handleEditUser(user) }}>Edit user</button>
                                </td>
                                <td>
                                    <button onClick={() => { this.handleDeleteUser(user) }}>Delete User</button>
                                </td>
                            </tr>)}
                    </tbody>
                </table>
            </div>
        )
    }

    componentDidMount() {
        this.getUsers();
    }
}
