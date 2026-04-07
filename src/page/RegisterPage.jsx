import { useState } from "react";
import { Form, Button} from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";
import Swal from "sweetalert2";
import AuthCard from "../component/AuthCard";


const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const [errors, setErrors] = useState([]);
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    console.log(errors)

    const handleRegister = async(e) => {
        e.preventDefault();
        setErrors({});

        try {
            const res = await axios.post('http://127.0.0.1:8000/api/register', formData);
            Swal.fire({
                icon: "success",
                title: "Success Registration",
                text: "Go ahead sign in with your account",
                timer: 2000,
                showConfirmButton: false,
            });
            navigate("/login")
        } catch (error) {
            if(error.res && error.res.status === 422) {
                setErrors(error.res.data?.error);
            } else {
                const errorMsg = error.res?.data?.message || "Internal server error";
                Swal.fire({
                icon: "error",
                title: "Error Registration",
                text: errorMsg,
                timer: 2000,
                })
            }
        }
    };

    return (
        <AuthCard title="RegisterForm">
            <Form onSubmit={handleRegister}>    
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Name</Form.Label>
                    <Form.Control isInvalid={!errors?.name} name="name" type="text" placeholder="Enter your name" onChange={handleChange}></Form.Control>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Email</Form.Label>
                    <Form.Control isInvalid={!errors?.email} name="email" type="email" onChange={handleChange} placeholder="Enter your email"></Form.Control>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Password</Form.Label>
                    <Form.Control isInvalid={!errors?.email} name="password" type="Password" onChange={handleChange} placeholder="Enter your password"></Form.Control>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Confirm Password</Form.Label>
                    <Form.Control isInvalid={!errors?.email} name="confirm_password" type="Password" onChange={handleChange} placeholder="Enter your Cconfirm password"></Form.Control>
                </Form.Group>
                <Button variant="primary" className="w-100" type="submit">Save</Button>
            </Form>
        </AuthCard>
    );
};

export default RegisterPage;