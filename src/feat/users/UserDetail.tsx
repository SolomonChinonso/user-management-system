import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../../app/store';


const UserDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const user = useAppSelector((state) => 
        state.users.users.find((u) => u.id === Number(id))
);

if (!user){
    return (
        <div>
            <h2>User Not Found</h2>
            <Link to="/users">Back to Users List</Link>
        </div>
    );
}

return (
    <div style={{ padding: '20px', border: '1px solid #bbb', maxWidth: '500px', margin: '20px auto' }}>
        <h2>User Details</h2>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        {user.address && (
            <div>
                <h3>Address:</h3>
                <p>Street: {user.address.street || 'N/A'}</p>
                <p>Suite: {user.address.suite || 'N/A'}</p>
                <p>City: {user.address.city || 'N/A'}</p>
                <p>Zipcode: {user.address.zipcode || 'N/A'}</p>
            </div>
        )}
        <Link to ="/users" style={{ display: 'inline-block', marginTop: '20px'}}>Back to Users List</Link>
    </div>
);
};

export default UserDetail;