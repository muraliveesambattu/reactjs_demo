import React, { Component } from 'react'
import { UserContextConsumer } from './UserContext';

export default class UserComp extends Component {
  render() {
    return (
      <div>
        <h2>Welcome to User Component</h2>
        <UserContextConsumer>
          {
            (val) => {
              return <h2 style={{color:"red"}}>{val}</h2>
            }
          }
        </UserContextConsumer>

      </div>
    )
  }
}
