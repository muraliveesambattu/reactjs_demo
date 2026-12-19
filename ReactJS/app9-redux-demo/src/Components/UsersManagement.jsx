import React, { Component } from 'react'
import { connect } from 'react-redux'
import { createUser, deleteUser } from '../usersSlice';

class UsersManagement extends Component {

    handleDelete = (user) => {
        console.log("handleDelete Called !!!!");
        this.props.dispatch(deleteUser(user))
    }

    handleAddUser = () => {
        this.props.dispatch(createUser("Murali"))
    }
    render() {
        console.log(this.props);
        return (
            <div>
                <h2>Welcome to UsersManagement Component </h2>
                <button onClick={this.handleAddUser}>Create USer</button>
                <ul>
                    {this.props.users.map((usr, i) => {
                        return <li key={i} onClick={() => { this.handleDelete(usr) }}>{usr}</li>
                    })}
                </ul>
            </div>
        )
    }
}

function mapStateToProps(state) {
    return {
        users: state.users
    }
}



export default connect(mapStateToProps)(UsersManagement)