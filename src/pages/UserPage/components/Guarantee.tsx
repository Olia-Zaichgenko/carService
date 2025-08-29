import React from 'react';
import  '../sections/AboutUs/AboutUs.module.scss';
import line from '../../../assets/img/gear_line.svg';

const Guarantee = ({text}) => {
    return (
        <div style={{
            display:'flex',
            flexDirection:'row'
        }}>
            <div style={{
                background: 'url(src/assets/img/gear.svg)',
                aspectRatio: '0.87/1',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                width: '8vw',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}>
                <p style={{fontSize: '14px', color: '#fff', width: '70%'}}>гарантия {text}</p>
            </div>
            <img src={line} style={{
                marginLeft:'-1.15vh'
            }}/>
        </div>
    );
};

export default Guarantee;