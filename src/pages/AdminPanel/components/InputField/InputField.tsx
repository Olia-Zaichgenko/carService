import React from 'react';

const InputField = ({placeholder, className = '', ref, type}) => {
    return (
        <div className={className}>
            <h3>{placeholder}</h3>
            <input
                type={type}
                placeholder={placeholder}
                ref={ref}
                style={{
                    background:'transparent',
                    border:'1px solid #fff',
                    borderRadius:'8px',
                    boxShadow:'none',
                    width:'100%',
                    height:'100%'
            }}
            />
        </div>
    );
};

export default InputField;