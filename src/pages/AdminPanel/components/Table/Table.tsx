import React from 'react';
import classes from './Table.module.scss';
import {TbTrashXFilled} from "react-icons/tb";

const Table = ({theadItem, tableItem, action}) => {
    return (
        <table>
            <thead>
            <tr>
                {theadItem.}
                <th>Название</th>
                <th>Стоимость</th>
                <th>Время</th>
                <th></th>
            </tr>
            </thead>
            <tbody>
            {tableItem?.map((el, index) => (
                <tr>
                    <th>{el.name}</th>
                    <th>{el.cost}</th>
                    <th>{el.time}</th>
                    <th>
                        <button onClick={() => removeService(index)}><TbTrashXFilled size={25}/></button>
                    </th>
                </tr>
            ))}
            </tbody>
        </table>
    );
};

export default Table;