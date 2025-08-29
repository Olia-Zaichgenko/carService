import React from 'react';
import classes from './Card.module.scss';

const Card = ({header, children}) => {
    return (
        <div className={classes.card}>
            <h3 style={{marginBottom:'5vh'}}>{header}</h3>
            {children}
        </div>
    );
};

export default Card;