import React, {useEffect, useRef, useState} from 'react';
import classes from './Services.module.scss';
import Card from "../../components/Card/Card.tsx";
import InputField from "../../components/InputField/InputField.tsx";
import {ServicesInputs} from "../../../../Date.tsx";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { TbTrashXFilled } from "react-icons/tb";
import {StorageService} from "../../utils/Storage.ts";

const Services = () => {
    const [servicesArr, setServicesArr] = useState(StorageService.get('services') || []);
    const [selectedImage, setSelectedImage] = useState(null)
    const refInputs = useRef<(HTMLInputElement | null)[]>([]);
    const fileRef=useRef<HTMLInputElement>(null);

    useEffect(() => {
        setServicesArr(StorageService.get('services'))
    }, []);

    useEffect(() => {
        StorageService.set('services', servicesArr)
    }, [servicesArr]);

    const addService = () =>{
        if (refInputs.current.every(el =>el?.value!=='') && selectedImage){
            const newService ={
                name: refInputs.current[0]?.value,
                cost: refInputs.current[1]?.value,
                time: refInputs.current[2]?.value,
                image: selectedImage,
            }
            setServicesArr(prev => [newService, ...prev]);
            refInputs.current.forEach(el=>{
                el.value=''
            })
            setSelectedImage(null)
        }
    }

    const removeService = (index) =>{
        setServicesArr(prev => prev.filter((el, idx) => idx !== index));
    }

    const fileChange = (e) =>{
        const file = e.target.files[0];
        if (file){
            const reader = new FileReader();
            reader.onload = (event) => {
                setSelectedImage(event.target.result);
            }
            reader.readAsDataURL(file)
        }
    }


    return (
        <div className={classes.services}>
            <h4>Управление услугами</h4>
            <Card
                header={'Добавить новую услугу'}
            >
                <div className={classes.servicesInf}>
                    <div className={classes.additionForm}>
                        {ServicesInputs.map((el, index) => (
                            <InputField
                                key={index}
                                placeholder={el.text}
                                type={el.type}
                                className={index < 3 ? classes.inputColumn : classes.fullWidthInput}
                                ref={(el: HTMLInputElement | null) => {
                                    refInputs.current[index] = el;
                                }}
                            />
                        ))}
                    </div>
                    <div className={classes.photo}>
                        {selectedImage ? (
                            <img src={selectedImage}
                                 style={{
                                     width:'80%',
                                     height:'80%',
                                     objectFit:'cover',
                                 }}
                            />
                        ) : (
                            <>
                                <IoCloudDownloadOutline size={50} color={'#fff'}/>
                                <p>Загрузить обложку</p>
                            </>
                        )}
                        <input
                            ref={fileRef}
                            onChange={fileChange}
                            type={"file"}
                            style={{
                                opacity:'0',
                                width: '100%',
                                height: '100%',
                                position: 'absolute',
                                top: '0',
                                right: '0',
                            }}
                            accept='/image*'
                        />
                    </div>
                </div>
                <button onClick={addService}>+ Добавить новую услугу</button>
            </Card>
            <Card
                header={'Список услуг'}
            >
                <table>
                    <thead>
                    <tr>
                        <th>Название</th>
                        <th>Стоимость</th>
                        <th>Время</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    {servicesArr?.map((el, index) => (
                        <tr>
                            <th>{el.name}</th>
                            <th>{el.cost}</th>
                            <th>{el.time}</th>
                            <th>
                                <button onClick={()=>removeService(index)}><TbTrashXFilled size={25}/></button>
                            </th>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
};

export default Services;