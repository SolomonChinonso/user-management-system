import React from "react";
import { deleteUser } from './userSlice';
import type { User } from './userSlice';
import { useAppDispatch } from '../../app/store';
import { Link } from 'react-router-dom';

interface UserCardProps {
    user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
    const dispatch = useAppDispatch();

    return (
        <div style={{ border: '1px solid #ccc', padding: '16px', margin: '12px', borderRadius: '8px', backgroundColor: 'white'}}>
            <h3>{user.name}</h3>
            <p><strong>Email</strong> {user.email}</p>
            {user.address && (
                <p><strong>City:</strong> {user.address.city}</p>
            )}
            <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                <Link to={`/users/${user.id}`} style={{textDecoration: 'none', backgroundColor: '#3b6196', color: 'white', padding: '4px', borderRadius: '8px'}}>View Details</Link>

<Link
  to={`/edit-user/${user.id}`}
  style={{ textDecoration: 'none', backgroundColor: '#277c4e', color: 'white', padding: '4px', borderRadius: '8px' }}
>
  Edit
</Link>
                <button onClick={() => dispatch(deleteUser(user.id))} style={{ color: 'white', border: 'none', padding: '4px 8px', cursor: 'pointer',textDecoration: 'none', backgroundColor: '#963b3b', borderRadius: '8px'}}>Delete</button>
            </div>
        </div>
    );
};

export default UserCard;