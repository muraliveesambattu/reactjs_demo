import React, { Component } from 'react'
import Counter from './Counter'

export default class ClickCounterRP extends Component {
    render() {
        return (
            <div>
                <Counter render={({ count, handleIncrement, handleDecrement, handleReset }) => <div>
                    <h2>Welcome to ClickCounter Component !!</h2>
                    <button onClick={handleIncrement}>Increment</button>
                    <button onClick={handleDecrement}>Decrement</button>
                    <button onClick={handleReset}>Reset</button>
                    <h2>Count : {count}</h2>
                </div>} />
            </div>
        )
    }
}
