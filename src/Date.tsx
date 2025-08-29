import service1 from './assets/img/service1.png';
import { IoCarSportOutline } from "react-icons/io5";
import { GoChecklist } from "react-icons/go";
import { LuCalendar1 } from "react-icons/lu";

export const DateServices = [
    {
        id: 1,
        name:'балансировка колес',
        imageUrl: service1,
    },
    {
        id: 2,
        name:'ремонт шин',
        imageUrl: service1,
    },
    {
        id: 3,
        name:'сезонная замена шин',
        imageUrl: service1,
    },
    {
        id: 4,
        name:'прака дисков',
        imageUrl: service1,
    },
    {
        id: 5,
        name:'лшиповка шин',
        imageUrl: service1,
    },
    {
        id: 6,
        name:'балансировка колес',
        imageUrl: service1,
    },
    {
        id: 7,
        name:'ремонт шин',
        imageUrl: service1,
    },
    {
        id: 8,
        name:'сезонная замена шин',
        imageUrl: service1,
    },
]

export const Inputs = [
    {text:'Ваше ФИО'},
    {text:'Ваш телефон'},
    {text:'Ваша электронная почта'},
]

export const Menu = [
    {id: 1, icon: <IoCarSportOutline size={35}/>, text:'Услуги'},
    {id: 2, icon: <GoChecklist size={35}/>, text:'Заказы'},
    {id: 3, icon: <LuCalendar1 size={35}/>, text:'Расписание'},
]

export const ServicesInputs = [
    {text:'Название услуги', type:'text'},
    {text:'Стоимость услуги', type: 'number'},
    {text:'Время выполнения (мин)', type: 'number'},
    {text:'Описание', type: 'text'},
]