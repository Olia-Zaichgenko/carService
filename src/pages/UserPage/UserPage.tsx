import React from 'react';
import AboutUs from "./sections/AboutUs/AboutUs.tsx";
import Services from "./sections/Services/Services.tsx";
import CostCalculation from "./sections/CostCalculation/CostCalculation.tsx";

const UserPage = () => {
    return (
        <div>
            <AboutUs/>
            <Services/>
            <CostCalculation/>
        </div>
    );
};

export default UserPage;