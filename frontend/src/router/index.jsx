import { createBrowserRouter} from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Form from "../pages/Form";
import Display from "../pages/Display";
import Update from "../pages/Update";

export const router = createBrowserRouter([
    {
        element:<MainLayout/>,
        children:[
            {
                path:'/',
                element:<Home/>
            },
            {
                path:'/form',
                element:<Form/>
            },
            {
                path:'/list',
                element:<Display/>
            },
            {
                path:'/update/:id',
                element:<Update/>
            }
        ]
    }
])