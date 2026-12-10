import React, { Component } from 'react'
import UserForm from './UserForm';
import UsersTable from './UsersTable';

export default class Users extends Component {
    constructor(props) {
        super(props)

        this.state = {
            user: {
                fname: "",
                lname: "",
                email: ""
            },
            editIndex: null,
            users: [
                {
                    "fname": "John",
                    "lname": "Smith",
                    "email": "john.smith@example.com"
                },
                {
                    "fname": "David",
                    "lname": "Wilson",
                    "email": "david.wilson@example.com"
                },
                {
                    "fname": "Sarah",
                    "lname": "Johnson",
                    "email": "sarah.johnson@example.com"
                },
                {
                    "fname": "Michael",
                    "lname": "Brown",
                    "email": "michael.brown@example.com"
                },
                {
                    "fname": "Emma",
                    "lname": "Davis",
                    "email": "emma.davis@example.com"
                }
            ]
        }
    }

    handleDelete = (index) => {
        const newUsers = [...this.state.users];
        newUsers.splice(index, 1);
        this.setState({ users: newUsers })
    }

    handleChange = (event) => {
        const newUser = { ...this.state.user }
        newUser[event.target.name] = event.target.value
        this.setState({ user: newUser })
    }

    handleSubmit = () => {
        const newUsers = [...this.state.users];
        newUsers.push(this.state.user);
        this.setState({ users: newUsers })
        this.handleClearForm()
    }

    handleClearForm = () => {
        const newUser = {
            fname: "",
            lname: "",
            email: ""
        }
        this.setState({
            user: newUser
        })
    }
    handleEdit = (user, index) => {
        this.setState({ user, editIndex: index })
    }

    handleUpdate = () => {
        const newUsers = [...this.state.users]
        newUsers[this.state.editIndex] = this.state.user;
        this.setState({users:newUsers , editIndex:null})
        this.handleClearForm();
    }
    render() {
        const { users } = this.state
        return (
            <div>
                <UserForm 
                    user={this.state.user} 
                    editIndex={this.state.editIndex} 
                    handleChange={this.handleChange} 
                    handleSubmit={this.handleSubmit}
                    handleUpdate={this.handleUpdate}
                    />
                <UsersTable 
                    users={this.state.users}
                    handleEdit={this.handleEdit}
                    handleDelete={this.handleDelete}
                    />
            </div>
        )
    }
}
