import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const Protect = ({children}) => {
     const navigate = useNavigate()
     const isAuthorized = false

     useEffect(() => {
        if(!isAuthorized){
            navigate('/sign-up')
        }
        return (
            children
        )
     },[])
}
export default Protect