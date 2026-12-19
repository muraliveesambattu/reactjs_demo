import React, { Component } from 'react'

export default class UserForm extends Component {
    render() {
        const { firstname, lastname, email } = this.props.user
        return (
            <div>
                <form>
                    <label htmlFor="">First Name : </label>
                    <input type="text" name="firstname" value={firstname}  onChange={this.props.handleOnChange}/> <br />
                    <label htmlFor="">Last Name : </label>
                    <input type="text" name="lastname" value={lastname} onChange={this.props.handleOnChange}/> <br />
                    <label htmlFor="">email : </label>
                    <input type="text" name="email" value={email} onChange={this.props.handleOnChange}/> <br />
                    {this.props.isEdit ? <button type='button' onClick={this.props.handleUpdate}>Update user</button>: <button type='button' onClick={this.props.handleSubmit}>Create user</button>}
                  
                </form>
            </div>
        )
    }
}
