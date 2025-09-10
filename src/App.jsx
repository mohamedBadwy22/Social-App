import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import MainLayOut from './Pages/MainLayOut/MainLayOut';
import Posts from './Pages/Posts/Posts';
import Profile from './Pages/Profile/Profile';
import SignUp from './Pages/SignUp/SignUp';
import SignIn from './Pages/SignIn/SignIn';
import Home from './Pages/Home/Home';
import NotFound from './Pages/NotFound/NotFound';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import AuthorizedContextProvider from './Context/AuthorizedContext/AuthorizedContext';
import ProtectRoute from './Component/ProtectRoute/ProtectRoute';
import CurrentUserProvider from './Context/CurrentUser/CurrentUser';
import Hero from './Pages/Hero/Hero';
import Settings from './Pages/Settings/Settings';
import ChangePassword from './Component/ChangePassword/ChangePassword';
import UploadPhoto from './Component/UploadPhoto/UploadPhoto';

function App() {

  const routes =createBrowserRouter([{
    path:'/',element:<MainLayOut/>,children:[
      {index:true,element:<Hero/>},
      {path:'/home',element:<ProtectRoute tokenRequired={true}><Home/></ProtectRoute>},
      {path:'/settings',element:<ProtectRoute tokenRequired={true}><Settings/></ProtectRoute>,children:[
        {path:'changePassword',element:<ProtectRoute tokenRequired={true}><ChangePassword/></ProtectRoute>},
        {index:true,element:<ProtectRoute tokenRequired={true}><UploadPhoto/></ProtectRoute>}
      ]},
      {path:'/posts',element:<ProtectRoute tokenRequired={true}><Posts/></ProtectRoute>},
      {path:'/profile',element:<ProtectRoute tokenRequired={true}><Profile/></ProtectRoute>,children:[
        {path:'uploadPhoto',element:<UploadPhoto/>}
      ]},
      {path:'/register',element:<ProtectRoute tokenRequired={false}><SignUp/></ProtectRoute>},
      {path:'/signin',element:<ProtectRoute tokenRequired={false}><SignIn/></ProtectRoute>},
      {path:'*',element:<NotFound/>}
    ]
  }])

    const query = new QueryClient();

  return (
    <>
    
      <AuthorizedContextProvider>
        <CurrentUserProvider>
          <QueryClientProvider client={query}>
          <RouterProvider router={routes}></RouterProvider>
          </QueryClientProvider>
        </CurrentUserProvider>
      </AuthorizedContextProvider>
    
    </>
  )
}

export default App
