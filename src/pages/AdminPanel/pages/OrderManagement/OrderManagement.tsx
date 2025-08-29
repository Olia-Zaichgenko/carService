import React from 'react';
import classes from './OrderManagement.module.scss';
import Card from "../../components/Card/Card.tsx";

const OrderManagement = () => {
    return (
        <div>
            <h4>Управление заказами</h4>
            <Card
                header={'Список заказов'}
            >
                <table>
                    <thead>
                    <tr>
                        <th>Id</th>
                        <th>Клиент</th>
                        <th>Услуга</th>
                        <th>Дата и время</th>
                        <th>Статус</th>
                    </tr>
                    </thead>
                </table>
            </Card>
        </div>
    );
};

export default OrderManagement;