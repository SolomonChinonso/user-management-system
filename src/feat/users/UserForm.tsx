// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { useAppDispatch, useAppSelector } from '../../app/store';
// import { addUser, updateUser  } from './userSlice';

// const UserForm: React.FC = () => {
//     const { id } = useParams<{ id: string }>();
//     const navigate = useNavigate();
//     const dispatch = useAppDispatch();

//     const isEditMode = Boolean(id);
//     const existingUser = useAppSelector((state) => state.users.users.find((u) => u.id === Number(id)));

//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [city, setCity] = useState('');

//     useEffect(() => {
//         if (isEditMode && existingUser) {
//             setName(existingUser.name);
//             setEmail(existingUser.email);
//             setCity(existingUser.address?.city || '');
//         }
//     }, [isEditMode, existingUser]);

//     const handleSumit = (e: React.FormEvent) => {
//         e.preventDefault();

//         if (!name || !email) {
//             alert('Please fill out Name and Email');
//             return;
//         }

//         const userData = {
//             name,
//             email,
//             address: {
//                 street: '',
//                 suite: '',
//                 city,
//                 zipcode: ''
//             }
//         };

//         if (isEditMode && existingUser) {
//             dispatch(updateUser({ ...userData, id: existingUser.id }));
//         } else {
//             dispatch(addUser(userData));
//         }

//         navigate('/users');
//     };

//     return (
//         <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ddd' }}>
//             <h2>{isEditMode ? 'Edit User' : 'Add User'}</h2>
//             <form onSubmit={handleSumit}>

//                 <div style={{ marginBottom: '12px' }}>
//                 <label style={{ display: 'block' }}>Name:</label>
//                 <input 
//                 type="text" 
//                 value={name}
//                 onChange={(e) => setName(e.target.value)} 
//                 style={{ width: '100%', padding: '8px' }}  />
//             </div>

//             <div style={{ marginBottom: '12px' }}>
//                 <label style={{ display: 'block' }}>Email:</label>
//                 <input type="email" 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)} 
//             style={{ width: '100%', padding: '8px' }}  />
//             </div>

//             <div style={{ marginBottom: '12px' }}>
//                 <label style={{ display: 'block' }}>City:</label>
//                 <input type="text" 
//             value={city}
//             onChange={(e) => setCity(e.target.value)} 
//             style={{ width: '100%', padding: '8px' }}  />
//             </div>

//             <button type='submit' style={{ padding: '10px 15px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}> {isEditMode ? 'Save Changes' : 'Create User'}
//             </button>

//             <button type='button' onClick={() => navigate('/users')} style={{ marginLeft: '10px', padding: '10px 15px', background: 'gray', color: 'white', border: 'none', cursor: 'pointer' }}>
//                 Cancel
//             </button>
//             </form>
//         </div>
//     );
// };

// export default UserForm

import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { addUser, updateUser } from "./userSlice";

const UserForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const isEditMode = Boolean(id);

  const existingUser = useAppSelector((state) =>
    state.users.users.find((u) => u.id === Number(id))
  );

  const [formData, setFormData] = useState(() => ({
    name: existingUser?.name ?? "",
    email: existingUser?.email ?? "",
    city: existingUser?.address?.city ?? "",
  }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill out Name and Email");
      return;
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      address: {
        street: "",
        suite: "",
        city: formData.city,
        zipcode: "",
      },
    };

    if (isEditMode && existingUser) {
      dispatch(
        updateUser({
          ...userData,
          id: existingUser.id,
        })
      );
    } else {
      dispatch(addUser(userData));
    }

    navigate("/users");
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
      }}
    >
      <h2>{isEditMode ? "Edit User" : "Add User"}</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label style={{ display: "block" }}>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label style={{ display: "block" }}>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label style={{ display: "block" }}>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

       <div style={{display: 'flex', justifyContent: 'center'}}>
         <button
          type="submit"
          style={{
            padding: "5px 5px",
            background: 'rgb(10, 142, 135)',
            color: "white",
            border: "none",
            cursor: "pointer", borderRadius: '20px'
          }}
        >
          <h2>{isEditMode ? "Edit User" : "Add User"}</h2>
        </button>

        <button
          type="button"
          onClick={() => navigate("/users")}
          style={{
            marginLeft: "10px",
            padding: "5px 10px",
            background: "#dd1f1f",
            color: "white",
            border: "none",
            cursor: "pointer", borderRadius: '20px'
          }}
        >
         <h2>Cancel</h2>
        </button>
       </div>
      </form>
    </div>
  );
};

export default UserForm;