import React, { Component } from 'react'

export default class UserForm extends Component {
    constructor(props) {
        super(props)

        this.state = {
            fname: "",
            lname:""
        }
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value })
    }
    render() {
        return (
            <>
                <div>UserForm</div>

                <hr />

                <form>
                    <label htmlFor="">First Name :</label>
                    <input type="text" name="fname" onChange={(event) => { this.handleChange(event) }} value={this.state.fname} /> <br />
                    <label htmlFor="">Last Name :</label>
                    <input type="text" name="lname" onChange={(event) => { this.handleChange(event) }} value={this.state.lname} /> <br />
                    
                    <button>Create</button>
                </form>
            </>
        )
    }
}
