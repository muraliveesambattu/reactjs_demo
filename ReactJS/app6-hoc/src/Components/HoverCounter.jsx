import React, { Component } from 'react'

export default class HoverCounter extends Component {
    constructor(props) {
        super(props)

        this.state = {
            count: 0
        }
    }

    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 })
    };
    handleDecrement = () => {
        this.setState({ count: this.state.count - 1 })

    };
    handleReset = () => {
        this.setState({ count: 0 })
    };

    render() {
        return (
            <div>
                <h2>Welcome to HoverCounter Component !!</h2>

                <button onMouseOver={this.handleIncrement}>Increment</button>
                <button onMouseOver={this.handleDecrement}>Decrement</button>
                <button onMouseOver={this.handleReset}>Reset</button>

                <h2>Count : {this.state.count}</h2>
            </div>
        )
    }
}
