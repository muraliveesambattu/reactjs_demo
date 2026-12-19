import React, { Component } from 'react'
import Parent from './Parent'

export default class Main extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         message:"Welcome Context API DEMO"
      }
    }
  render() {
    return (
      <div>
        <h2>Welcome to Main Conponent</h2>

        <hr />
        <Parent message={this.state.message}/>
      </div>
    )
  }
}
