import React, { useState } from "react";

function FormValid() {
    const [formData, setFormData] = useState(
        {
            name: '',
            age: '',
            email: '',
            phone: '',
            password: '',
            confirmPassword: '',
            address: '',
            terms: false
        }
    )
    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData(
            prev => ({
                ...prev,
                [name]: type === "checkbox" ? checked : value
            })
        )
    }

    const handleSubmit = (e) => {
        // preventdefault-after submiting form, it prevents page from auto refresh
        e.preventDefault()
        if (validate()) {
            alert("Great! We got your details")
        }
    }

    const validate = (e) => {
        let tempErrors = {}

        // after trimming white spaces if field is empty
        if (!formData.name.trim()) {
            tempErrors.name = "Name is required"
        }
        const ageNum = Number(formData.age)
        if (!ageNum || ageNum < 18 || ageNum > 100) {
            tempErrors.age = "Age must be between 18 and 100"
        }

        if ((!formData.email.includes('@')) && (!formData.email.includes('.'))) {
            tempErrors.email = "email must have '@' and '.'"
        }


        if (formData.password.length < 6) {
            tempErrors.password = "password must be atleast 6 digit"
        }

        if (formData.password !== formData.confirmPassword) {
            tempErrors.confirmPassword = "password do not match"
        }

        const phoneNum=Number(formData.phone)
        if (!phoneNum == 10) {
            tempErrors.phone = "phone must have 10 digit"
        }
        if (!formData.address.trim()) {
            tempErrors.address = "please fill out the address field"
        }

        if (!formData.terms) {
            tempErrors.terms = "Please accept terms and condition"
        }

        setErrors(tempErrors)

        return Object.keys(tempErrors).length === 0
    }

    return (
        <>
            <div style={{
                width: "50%", margin: "auto", background: "lightGrey",
                border: "2px solid grey", padding: "auto", fontFamily: "sans-serif",
    
            }}>
                <form onSubmit={handleSubmit}>
                    <div>
                        <h1 style={{ textAlign: "center" }}>Login form</h1>
                        <label>Name:</label><br />
                        <input name="name" value={formData.name} onChange={handleChange} />
                        {errors.name && <p style={{ color: "red" }} >{errors.name}</p>}
                    </div>

                    <div>
                        <label>Age:</label>
                        <input type="number" name="age" value={formData.age} onChange={handleChange} />
                        {errors.age && <p style={{ color: "red" }} >{errors.age}</p>}
                    </div>

                    <div>
                        <label>Email:</label>
                        <input name="email" value={formData.email} onChange={handleChange} />
                        {errors.email && <p style={{ color: "red" }} >{errors.email}</p>}
                    </div>

                    <div>
                        <label>Phone No:</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                        {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
                    </div>

                    <div>
                        <label>Password:</label>
                        <input name="password" type="password" value={formData.password} onChange={handleChange} />
                        {errors.password && <p style={{ color: "red" }} >{errors.password}</p>}
                    </div>

                    <div>
                        <label>Confirm Password:</label>
                        <input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} />
                        {errors.confirmPassword && <p style={{ color: "red" }} >{errors.confirmPassword}</p>}
                    </div>

                    <div>
                        <label>Address:</label><br />
                        <textarea name="address" value={formData.address} onChange={handleChange} />
                        {errors.address && <p style={{ color: "red" }} >{errors.address}</p>}
                    </div>

                    <div>
                        <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} /> I Accept terms and conditions

                        {errors.terms && <p style={{ color: 'red' }}>{errors.terms}</p>}
                    </div>

                    <div>
                        <button style={{ maxWidth: "100%" }} type="submit">Submit</button>
                    </div>

                </form>
            </div>
        </>
    )





}

export default FormValid