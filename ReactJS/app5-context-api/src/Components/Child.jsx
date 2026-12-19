import React, { Component } from 'react'
import User from './User'

export default class Child extends Component {
  render() {
    console.log("In Child -> ",this.props);
    return (
      <div>
        <h2>Welcome to Child Component</h2>
        <hr />
        <User message={this.props.message}/>
      </div>
    )
  }
}
