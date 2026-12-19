import React, { Component } from 'react'
import LifeCycleB from './LifeCycleB';
import UserInfo from './UserInfo';

export default class LifeCycleA extends Component {
    constructor(props) {
        console.log("LifeCycleA constructor triggered !!!!");
        super(props)

        this.state = {
            firstMessage: "Hello From LifeCycle !!!",
            users: [],
            count: 0
        }
    }

    static getDerivedStateFromProps() {
        console.log("LifeCycleA getDerivedStateFromProps triggered !!!!");

        return null;
    }
    render() {
        console.log("LifeCycleA render triggered !!!!");

        return (
            <div>
                <h2>Hello from LifeCycleA Component !!</h2>
                {/* <button onClick={()=> this.setState({firstMessage:"Changed after Clicking the button .."})}>Change Message</button> */}
                {/* <ul>
                    {this.state.users.map(function (user) {
                        return <li>{user.email}</li>
                    })}
                </ul> */}
                {/* <LifeCycleB firstMessage={this.state.firstMessage}/> */}
                    <h2>{this.state.count}</h2>
                <button onClick={() => this.setState({ count: this.state.count + 10 })}>Change Info</button>
                {this.state.count !== 10 && <UserInfo />}
            </div>
        )
    }

    componentDidMount() {
        console.log("LifeCycleA componentDidMount triggered !!!!");
        // fetch("https://jsonplaceholder.typicode.com/users")

        //     .then(function (response) {
        //         return response.json()
        //     })
        //     .then((data) => {
        //         console.log(this);
        //         this.setState({ users: data })
        //     })
    }

}
