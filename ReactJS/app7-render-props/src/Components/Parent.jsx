import React, { Component } from 'react'
import Child from './Child'

export default class Parent extends Component {
    constructor(props) {
        super(props)

        this.state = {
            message: "Some Demo Message From Parent"
        }
    }

    showMessage = () => {
        return this.state.message
    }
    render() {
        return (
            <div>
                <h2>Welcome to Parent Component</h2>

                <Child render={this.showMessage}
                    someMesasgetwo={() => {
                        return <span>Hello I am also coing from another props function</span>
                    }} />
            </div>
        )
    }
}
