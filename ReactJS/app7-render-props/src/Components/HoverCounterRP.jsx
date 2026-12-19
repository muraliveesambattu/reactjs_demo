import React, { Component } from 'react'
import Counter from './Counter'

export default class HoverCounterRP extends Component {
    render() {
        return (
            <Counter render={({ count, handleIncrement, handleDecrement, handleReset }) => <div>
                <h2>Welcome to ClickCounter Component !!</h2>
                <button onMouseOver={handleIncrement}>Increment</button>
                <button onMouseOver={handleDecrement}>Decrement</button>
                <button onMouseOver={handleReset}>Reset</button>
                <h2>Count : {count}</h2>
            </div>} />
        )
    }
}
