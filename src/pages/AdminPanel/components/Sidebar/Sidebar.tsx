import React from 'react';
import classes from './Sidebar.module.scss';
import logo from '../../../../assets/img/logo.svg';
import MenuItem from "../MenuItem.tsx";
import {Menu} from "../../../../Date.tsx";

const Sidebar = ({changeSection, activeSection}) => {
    return (
        <div className={classes.sidebar}>
            <img src={logo} style={{width:'13vw'}}/>
            <div className={classes.sidebarMenu}>
                {Menu.map((el)=>(
                    <MenuItem
                        key={el.id}
                        icon={el.icon}
                        text={el.text}
                        active={el.id === activeSection}
                        changeSection={()=>changeSection(el.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default Sidebar;