import React from 'react';
import classes from '../sections/CostCalculation/CostCalculation.module.scss';

const IInputField = ({text}) => {
    return (
        <div>
            <p>{text}</p>
            <input/>
        </div>
    );
};

export default IInputField;