import React, { Component } from 'react'
import ParentComp from './ParentComp'
import { UserContextProvider } from './UserContext'

export default class MainComp extends Component {
  constructor(props) {
    super(props)

    this.state = {
      message: "Welcome to ReactJS Context Demo !!!"
    }
  }
  render() {
    return (
      <div>
        <h2>Welcome to Main Component !!</h2>

        <hr />
        <UserContextProvider value={this.state.message}>
          <ParentComp />
        </UserContextProvider>

      </div>
    )
  }
}
