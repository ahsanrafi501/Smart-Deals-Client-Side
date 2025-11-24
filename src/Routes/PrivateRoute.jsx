import React, { use } from 'react';
import { AuthContext } from '../Context/authContext';
import Register from '../Components/Register/Register';

const PrivateRoute = ({children}) => {
   const {user, loading} = use(AuthContext);

   if(loading){
    return <div>Loading.....</div>
   }
   if(!user){
    return <Register></Register>
   }
   return children;
};

export default PrivateRoute;