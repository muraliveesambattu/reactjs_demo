import React, { Component } from 'react'

export default class UserForm extends Component {

    render() {
        const { fname, lname, email } = this.props.user
        const { editIndex , handleChange , handleSubmit , handleUpdate} = this.props
        return (
            <>
                <div>UserForm</div>
              
                <form>
                    <label htmlFor="">First Name :</label>
                    <input type="text" name="fname" onChange={(event) => { handleChange(event) }} value={fname} /> <br />
                    <label htmlFor="">Last Name :</label>
                    <input type="text" name="lname" onChange={(event) => { handleChange(event) }} value={lname} /> <br />
                    <label htmlFor="">Email :</label>
                    <input type="text" name="email" onChange={(event) => { handleChange(event) }} value={email} /> <br />
                    {editIndex == null ? <button type='button' onClick={handleSubmit}>Create</button> : <button type='button' onClick={handleUpdate}>Update</button>}

                </form>
            </>
        )
    }
}
