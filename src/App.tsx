import { Ban , Siren , BellElectric , AlarmSmoke , FileWarning , CloudAlert} from 'lucide-react';
import Alert from "../Components/Alert/Alerts"
const App = () => {
    return (
    <div>
      <Alert type={"alert-primary"} icon={<BellElectric />} title={"Something Went Wrong"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!"/>
      <Alert type={"alert-secondary"} icon={<Ban />} title={"Hello World"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!"/>
      <Alert type={"alert-success"} icon={<CloudAlert />} title={"Hello World"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!"/>
      <Alert type={"alert-danger"} icon={<Siren />} title={"Hello World"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!"/>
      <Alert type={"alert-warning"} icon={<FileWarning />} title={"Hello World"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!"/>
      <Alert type={"alert-info"} icon={<AlarmSmoke />} title={"Hello World"} description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, asperiores voluptate voluptatem blanditiis corporis fugiat quis hic harum beatae sapiente!">
      
      </Alert>

    </div>
    )
}

export default App
