import React, { Component } from 'react'

export default class UsersTable extends Component {
    render() {
        const { users, handleEdit, handleDelete } = this.props
        return (
            <div>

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
                                <button onClick={() => { handleEdit(user, index) }}>Edit</button>
                            </td>
                            <td><button onClick={() => { handleDelete(index) }}>Delete</button></td>
                        </tr>)}
                    </tbody>
                </table>
            </div>
        )
    }
}
