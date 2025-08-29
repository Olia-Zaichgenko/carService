import React , {useState} from 'react';
import Sidebar from "./components/Sidebar/Sidebar.tsx";
import classes from './AdminPanel.module.scss';
import Services from "./pages/Services/Services.tsx";
import OrderManagement from "./pages/OrderManagement/OrderManagement.tsx";

const AdminPanel = () => {
    const [activeSection, setActiveSection] = useState(1);

    return (
        <div className={classes.adminPanel}>
            <Sidebar
                changeSection={(section)=>setActiveSection(section)}
                activeSection={activeSection}

            />
            <div className={classes.mainContent}>
                {activeSection === 1 ? (
                    <Services/>
                ) : activeSection === 2 ? (
                    <OrderManagement/>
                ) : (
                    <Services/>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;