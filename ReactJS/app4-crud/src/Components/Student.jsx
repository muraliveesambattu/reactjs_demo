import React, { Component } from 'react'
import StudentDetails from './StudentDetails'

export default class Student extends Component {
    constructor(props) {
        super(props)

        this.state = {
            studentInfo: {
                firstName: "Murali",
                lastName: "Krishna",
                email: "murali@gmail.com"
            },
            employeeInfo: {
                firstName: "Ram",
                lastName: "Ravi",
                email: "ram@gmail.com"
            }
        }
    }

    changestudentInfo = () => {
        this.setState({
            studentInfo: {
                firstName: "Ashok",
                lastName: "Kumae",
                email: "ashok@gmail.com"
            }
        })
    }

    chaneemployeeInfo=()=>{
        this.setState({
             employeeInfo: {
                firstName: "Indraja",
                lastName: "MM",
                email: "indraja@gmail.com"
            }
        })
    }
    render() {
        return (
            <>
                {/* <StudentDetails studentInfo={this.state.studentInfo} employeeInfo={this.state.employeeInfo}/> */}
                <StudentDetails {...this.state} changestudentInfo={this.changestudentInfo} chaneemployeeInfo={this.chaneemployeeInfo}/>

            </>
        )
    }
}

// 1. Context API 
// 2. Higer Order Components 
// 3. Render props 
// 4. React class Lifecycles
// 5. Routing 
// 6. Redux 