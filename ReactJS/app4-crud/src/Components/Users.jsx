import React, { Component } from 'react'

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
        const { fname, lname, email } = this.state.user
        return (
            <div>

                <form>
                    <label htmlFor="">First Name :</label>
                    <input type="text" name="fname" onChange={(event) => { this.handleChange(event) }} value={fname} /> <br />
                    <label htmlFor="">Last Name :</label>
                    <input type="text" name="lname" onChange={(event) => { this.handleChange(event) }} value={lname} /> <br />
                    <label htmlFor="">Email :</label>
                    <input type="text" name="email" onChange={(event) => { this.handleChange(event) }} value={email} /> <br />
                    {this.state.editIndex == null ? <button type='button' onClick={this.handleSubmit}>Create</button> : <button type='button' onClick={this.handleUpdate}>Update</button>}

                </form>

                <table border={1}>
                    <thead>
                        <tr>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => <tr>
                            <td>{user.fname}</td>
                            <td>{user.lname}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => { this.handleEdit(user, index) }}>Edit</button>
                            </td>
                            <td><button onClick={() => { this.handleDelete(index) }}>Delete</button></td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
        )
    }
}
