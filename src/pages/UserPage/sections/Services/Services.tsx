import React from 'react';
import classes from './Services.module.scss';
import ThreeDSlider from "../../components/ThreeDSlider/ThreeDSlider.tsx";

const Services = () => {
    return (
        <section className={classes.sectionServices}>
            <div className={classes.container}>
                <h2>Услуги</h2>
                <ThreeDSlider/>
            </div>
        </section>
    );
};

export default Services;