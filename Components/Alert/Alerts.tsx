import { X} from 'lucide-react';
import './index.scss'
import type { ReactNode } from 'react';
import type { AlertTypes } from "../../src/types";

interface IProps {
    type : AlertTypes;
    icon : ReactNode;
    title : string;
    description ? : string;
    children ? : ReactNode
}

const Alerts = ({type  , icon , title , description , children}  : IProps) => {
    return (
    <div className={type} >
        
        <div className="first-line alert-header">

        <div className='title'>
        {icon}
        
        <h4>{title}</h4>
        </div>

        <X className='close' size={20} />
        

        </div>

        {children ? children : <p>{description}</p> }

    </div>
    )
}


export default Alerts