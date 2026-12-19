import React, { Component } from 'react'
import HigherOrderCompoent from './HigherOrderComp'

class ClickCounterHOC extends Component {
    render() {
        return (
            <div>
                <h2>Welcome to ClickCounterHOC Comp</h2>

                <button onClick={this.props.handleIncrement}>Increment</button>
                <button onClick={this.props.handleDecrement}>Decrement</button>
                <button onClick={this.props.handleReset}>Reset</button>
                <h2>Count : {this.props.count}</h2>
            </div>
        )
    }
}

export default HigherOrderCompoent(ClickCounterHOC)