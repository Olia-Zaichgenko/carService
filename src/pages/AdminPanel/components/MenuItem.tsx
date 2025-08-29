import React from 'react';
import classes from './Sidebar/Sidebar.module.scss';

const MenuItem = ({active, icon, text, changeSection}) => {
    return (
        <div className={`${active ? classes.active : ''} ${classes.item}`} onClick={changeSection}>
            {icon}
            <p>{text}</p>
        </div>
    );
};

export default MenuItem;