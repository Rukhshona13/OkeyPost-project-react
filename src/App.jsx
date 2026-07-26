import { createBrowserRouter, RouterProvider } from "react-router-dom"

import Layout from './../pages/Layout';
import HowToBuy from './../pages/HowToBuy';
import Sales from './../pages/Sales';
import Prices from './../pages/Prices';
import Help from './../pages/Help';
import Bonuses from './../pages/Bonuses';
import Blog from './../pages/Blog';
import Shops from './../pages/Shops';

export default function App() {


let router=createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<HowToBuy/>
      },{
        path:"sales",
        element:<Sales/>
      },
      {
        path:"prices",
        element:<Prices/>
      },{
        path:"help",
        element:<Help/>
      },{
        path:"bonuses",
        element:<Bonuses/>
      },
      {
        path:"blog",
        element:<Blog/>
      },
       {
        path:"shops",
        element:<Shops/>
      }
    ]
  }
])

  return <RouterProvider router={router}/>
}
