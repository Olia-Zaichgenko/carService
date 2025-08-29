import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import UserPage from './pages/UserPage/UserPage.tsx';
import AdminPanel from './pages/AdminPanel/AdminPanel.tsx';

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<UserPage/>} />
                <Route path='adminPanel' element={<AdminPanel/>} />
            </Routes>
        </Router>
    );
};

export default App;