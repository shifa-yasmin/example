import {useNavigate} from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    const res=()=>{
        navigate("/product")
    }
  return (
    <div>
        <h1>Student Detials</h1>
        <button onClick={res}>click</button>
    </div>
  )
}

export default Home