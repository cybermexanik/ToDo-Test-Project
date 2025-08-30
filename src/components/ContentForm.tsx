import './ContentForm.css'
import React from 'react';
import CustomDropdown from "./ui/CustomDropdown";



const ContentForm = () => {
    return (
        <div className='content-form'>
                <h1 className='content-title'>todos</h1>
                <div className='inner-form'>
                    <CustomDropdown/>
                </div>
        </div>
    );
};


export default ContentForm;