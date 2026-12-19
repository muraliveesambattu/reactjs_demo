import React, { Component } from 'react'

export default class Counter extends Component {
    constructor(props) {
        super(props)

        this.state = {
            count: 0
        }
    }
    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 })
    }
    handleDecrement = () => {
        this.setState({ count: this.state.count - 1 })
    }
    handleReset = () => {
        this.setState({ count: 0 })
    }
    render() {
        return (
            <div>
                {this.props.render({
                    count: this.state.count,
                    handleIncrement: this.handleIncrement,
                    handleDecrement: this.handleDecrement,
                    handleReset: this.handleReset
                })}
            </div>
        )
    }
}
