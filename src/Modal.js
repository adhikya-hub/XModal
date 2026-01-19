import { useState } from "react";
import "./Modal.css";

function Modal({isOpen, onClose}){

    const [formData,setFormData]=useState({
        username: "",
        email: "",
        phone: "",
        dob: "",
    })

    const handleFormData=(e)=>{
        setFormData({...formData, [e.target.name]:e.target.value})
    }

    const validateInput=(e)=>{

        e.preventDefault();
  
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert("Invalid email. Please check your email address.");
            return;
        }
            
        if (formData.phone.length!==10) {
            alert("Invalid phone number. Please enter a 10-digit phone number.");
            return;
        }

        const selectedDate = new Date(formData.dob);
        const today = new Date();

        if (!formData.dob || selectedDate > today) {
            alert("Invalid date of birth. Date of birth cannot be in the future.");
            return;
        }

        alert("Form submitted successfully!");      

    }

    if (!isOpen) return
  
    else return(
        <>
        <div className="modal" onClick={onClose}>

            <div className="modal-content" onClick={(e) => e.stopPropagation()}>

                <h2>Fill Details</h2>

                <form  onSubmit={validateInput}>
                <label>Username:</label>
                <input type="text" id="username" name="username" value={formData.username} onChange={handleFormData} required />

                <label>Email Address:</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleFormData} required />

                <label>Phone Number:</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleFormData} required/>

                <label>Date of Birth:</label>
                <input type="date" id="dob" name="dob" value={formData.dob} onChange={handleFormData} required/>
                <br/>

                <button className="submit-button" type="submit">Submit</button>

                 </form>
                
            </div>

        </div>
        
        </>
    )

}

export default Modal