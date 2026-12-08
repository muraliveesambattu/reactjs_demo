import Person from "./Person";
import Student, { Student1, Student2 } from "../Components/Studnet";
// import { Student } from "../Components/Studnet";
import MyEmpoyeeComp from '../Components/Employee'

function App() {
  return <>
    <h2>Welcome to App Component !!</h2>
    <h2>Welcome to 2nd Heading </h2>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nulla quasi ad non qui vero libero repellendus delectus numquam iusto, deleniti sed, quisquam corporis quaerat est et, itaque vel doloremque corrupti.</p>
    <hr />
    <Person />
    <Student />
    <Student1 />
    <Student2 />

    <MyEmpoyeeComp />
  </>

}

export default App

// 1.Class Components 
// 2.Functional Components 