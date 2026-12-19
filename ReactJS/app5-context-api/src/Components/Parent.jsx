import React, { Component } from 'react'
import Child from './Child'

export default class Parent extends Component {
  render() {
    console.log(this.props);
    return (
      <div>
        <h2>Welcome to Parent Component</h2>
        <hr />
        <Child message={this.props.message}/>
      </div>
    )
  }
}
