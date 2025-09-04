import {createBrowserRouter} from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home';
import Chat from '../pages/Chat';
import About from '../pages/About';
import Feature from '../pages/Feature';

const router = createBrowserRouter([
    {
        path: '/',
        element:<App/>,
        children:[
            {
                path:"",
                element:<Home/>
            },
            {
                path:"/chat",
                element:<Chat/>
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/feature",
                element: <Feature/>
            }
        ]
    }
])

export default router;