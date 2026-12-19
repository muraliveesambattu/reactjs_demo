import React, { Component } from 'react'

export default class LifeCycleB extends Component {
    constructor(props) {
        super(props)

        this.state = {
            first: "Hello from LifeCycleB"
        }
        console.log("LifeCycleB constructor Rendered");
    }
    static getDerivedStateFromProps() {
        console.log("LifeCycleB getDerivedStateFromProps Rendered");
        return null;
    }
    render() {
        console.log("LifeCycleB render Rendered");
        return (
            <div>
                <h2>{this.props.firstMessage}</h2>
            </div>
        )
    }
    shouldComponentUpdate() {
        console.log("LifeCycleB shouldComponentUpdate Rendered");
        return true;
    }

    getSnapshotBeforeUpdate() {
        console.log("LifeCycleB getSnapshotBeforeUpdate Rendered");
    }

    componentDidUpdate(){
        console.log("LifeCycleB componentDidUpdate Rendered");
    }

    componentDidMount() {
        console.log("LifeCycleB componentDidMount Rendered");
    }
}
