/*import React from "react";*/
import { Routes, Route } from "react-router-dom";
import SignIn from "./pages/SignIn";
/*import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";*/
import { AuthProvider } from "./auth/AuthProvider";
import WhoAreYou from "./pages/WhoAreYou.tsx";
import {User,Baby} from "lucide-react";
import {SignUp} from "./pages/SignUp.tsx";
import {RestorePassword} from "./pages/RestorePassword.tsx";
import {Verify} from "./pages/Verify.tsx";
import {ChildUi} from "./pages/child-app/ChildUI.tsx";
import {ParentUI} from "./pages/parent-app/ParentUI.tsx";
import {RequestForm} from "./pages/child-app/RequestForm.tsx";
import AddChild from "./pages/parent-app/AddChild.tsx";
/*import ProtectedRoute from "./auth/ProtectedRoute";*/

export default function App() {
    const options = [
        {
            id: 'parent',
            icon: <User size={72} strokeWidth={1.2} className="text-slate-300/80" />,
            label: 'Self-limit'
        },
        {
            id: 'child',
            icon: <Baby size={72} strokeWidth={1.2} className="text-slate-300/80" />,
            label: 'Child-limit'
        }
    ];
    return (
        <AuthProvider>
            <Routes>
                <Route path="/" element={<WhoAreYou options={options} title={"Use app to ... ?"} orientation={"vertical"}/>} />
                <Route path="/signin" element={<SignIn/>}/>
                <Route path="/signup" element={<SignUp/>}/>
                <Route path="/verify" element={<Verify/>}/>
                <Route path="/child-ui" element={<ChildUi totalTimeLimit={60} initialTimeLeft={20}/>}/>
                <Route path="/request-form" element={<RequestForm/>}/>
                <Route path="/parent-ui" element={<ParentUI />}/>
                <Route path='/add-child' element={<AddChild/>}/>
                {/*<Route path="/" element={<WhoAreYou options={options} title={"Use app to ... ?"} orientation={"horizontal"} gap={35} headerTop={50} buttonsTop={150}/>} />*/}
                <Route path="/forgot" element={<RestorePassword />} />
                {/*<Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />*/}
            </Routes>
        </AuthProvider>
    );
}
