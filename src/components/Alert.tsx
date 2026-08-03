import { BsCheckCircle, BsExclamationTriangle } from "react-icons/bs";

interface IAlertProps{
    type: "error" | "success";
    message: string;
}

const Alert = ({type, message}: IAlertProps) => {
    const setColors = ()=>{
        if(type === 'error'){
            return "bg-red-100 text-red-900 border-red-200 "
        }
         return "bg-green-100 text-green-900 border-green-200 "
    }
  return (
    <div className={`text-sm reounded-md p-2 flex items-center my-1 ${setColors()}`}>
    {type === "error" ? <BsExclamationTriangle className="me-1"/>: <BsCheckCircle className="me-1"/>} {message}
    </div>
  )
}

export default Alert
