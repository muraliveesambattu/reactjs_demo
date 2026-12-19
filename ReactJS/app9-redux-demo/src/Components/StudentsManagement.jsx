import React, { Component } from 'react'
import { connect } from 'react-redux'

class StudentsManagement extends Component {
    render() {
        console.log(this.props);
        return (
            <div>
                <h2>StudentsManagement</h2>
                <ul>
                    {this.props.students.map((student,i)=>{
                        return <li key={i}>{student}</li>
                    })}
                </ul>
            </div>
        )
    }
}


function mapStateToProps(store) {
    return {
        students: store.students
    }
}

export default connect(mapStateToProps)(StudentsManagement)