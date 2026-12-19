import React, { Component } from 'react'

export default class Child extends Component {
    render() {
        console.log(this.props);
        return (
            <div>
                <h2>Welcome to Child Component !!!</h2>

                <h2 style={{ color: "Red" }}>{this.props.render()}</h2>
                <h2 style={{ color: "Red" }}>{this.props.someMesasgetwo()}</h2>
            </div>
        )
    }
}
