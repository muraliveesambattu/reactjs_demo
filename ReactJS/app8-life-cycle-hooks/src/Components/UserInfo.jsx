import React, { Component } from 'react'

export default class UserInfo extends Component {
  render() {
    return (
      <div>UserInfo</div>
    )
  }
  componentWillUnmount(){
    console.log("I will be Unmounted or Removed ");
  }
}
