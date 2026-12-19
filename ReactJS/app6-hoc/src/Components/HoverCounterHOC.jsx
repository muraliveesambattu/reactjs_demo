import React, { Component } from 'react'
import HigherOrderCompoent from './HigherOrderComp'

class HoverCounterHOC extends Component {
  render() {
    return (
      <div>
        <h2>Welcome HoverCounterHOC Component !!!</h2>

        <button onMouseOver={this.props.handleIncrement}>Increment</button>
        <button onMouseOver={this.props.handleDecrement}>Decrement</button>
        <button onMouseOver={this.props.handleReset}>Reset</button>
        <h2>Count : {this.props.count}</h2>
      </div>
    )
  }
}

export default HigherOrderCompoent(HoverCounterHOC)