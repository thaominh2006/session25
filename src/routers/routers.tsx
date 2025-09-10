import { createBrowserRouter } from "react-router-dom";
import App from "../App";


import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Contacts from "../pages/Bai2/Contacts";
import Login from "../pages/Bai3/Login";
import Register from "../pages/Bai4/Register";
import NotFound from "../pages/Bai5/NotFound";
import Homes from "../pages/Bai6/Homes";
import Product from "../pages/Bai6/Products";
import Detail from "../pages/Bai6/Detail";
import HomePage from "../pages/Bai7/HomePage";
import ListUser from "../pages/Bai8/ListUser";
import UserDetail from "../pages/Bai8/UserDetail";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      { path: "/", element: <Home></Home> },
      { path: "about", element: <About></About> },
      { path: "contact", element: <Contact></Contact> },

      { path: "contacts", element: <Contacts></Contacts> },

      {path: "login", element: <Login></Login>},
      {path: "register", element:<Register></Register>},

      { path: "*", element: <NotFound></NotFound>},

      { path: "home", element: <Homes></Homes> },
      { path: "product", element: <Product></Product> },
      { path: "detail", element: <Detail></Detail> },

      { path: "home-page", element: <HomePage></HomePage> },

      {path: "users", element: <ListUser></ListUser>},
      {path: "users/:id", element: <UserDetail></UserDetail>},

    ],
  },
]);