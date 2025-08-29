import React from 'react';
import classes from './CostCalculation.module.scss';
import IInputField from "../../components/IInputField.tsx";
import {DateServices, Inputs} from "../../../../Date.tsx";

const CostCalculation = () => {
    return (
        <section className={classes.sectionCalc}>
            <div className={classes.container}>
                <h2>Расчет стоимости</h2>
                <p style={{width:'30%'}}>Заполните форму и мы свяжемся с вами в кратчайшие сроки</p>
                {Inputs.map((el)=>(
                    <IInputField text={el.text}/>
                ))}
                <select>
                    {DateServices.map((el)=>(
                        <option>{el.name}</option>
                    ))}
                </select>
                <button>Записаться</button>
            </div>
        </section>
    );
};

export default CostCalculation;