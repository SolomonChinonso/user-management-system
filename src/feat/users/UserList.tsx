import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector  } from '../../app/store';
import { fetchUsers } from './userSlice';
import UserCard from './UserCard';
import { Link } from 'react-router-dom';

const UserList: React.FC = () => {
        const dispatch = useAppDispatch();
        const { users, loading, error } = useAppSelector((state) => state.users);

        useEffect(() => {
            if (users.length === 0) {
                dispatch(fetchUsers());
            }
        }, [dispatch, users.length]);

        if (loading) return <h2>Loading users...</h2>;
        if (error) return <h2>Error: {error}</h2>;

        return (
            <div style={{backgroundColor: '#e8efee', paddingBottom: '50px'}}>
                <h1>User Management System</h1>
                <Link to="/add-user" style={{ display: 'inline-block', marginBottom: '20px', padding: '8px 12px', background: 'rgb(10, 142, 135)', color:'white', textDecoration: 'none', borderRadius: '8px', position: 'fixed', right: '50px', top: '83px'}}>
                    + Add New User
                </Link>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>{users.map((user) => (
                    <UserCard key={user.id} user={user} />))}
                    </div>
            </div>
        );
    };


export default UserList;