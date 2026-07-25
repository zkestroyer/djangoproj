import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdPersonAdd, MdBlock, MdDelete, MdEdit } from 'react-icons/md';
import Button from '../components/Common/Button';
import Table from '../components/Common/Table';
import SearchBar from '../components/Common/SearchBar';
import Avatar from '../components/Common/Avatar';
import './Users.css';

const mockUsers = [
  { id: 1, firstName: 'Alice', lastName: 'Smith', email: 'alice@spm.com', role: 'Admin', status: 'Active', lastLogin: '2 hours ago' },
  { id: 2, firstName: 'Bob', lastName: 'Jones', email: 'bob@spm.com', role: 'Manager', status: 'Active', lastLogin: '1 day ago' },
  { id: 3, firstName: 'Charlie', lastName: 'Brown', email: 'charlie@spm.com', role: 'User', status: 'Suspended', lastLogin: '1 month ago' },
  { id: 4, firstName: 'Diana', lastName: 'Prince', email: 'diana@spm.com', role: 'User', status: 'Active', lastLogin: '5 mins ago' },
];

const Users = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = mockUsers.filter(u => 
    `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { label: 'User', key: 'user', render: (row) => (
      <div className="user-cell" onClick={() => navigate(`/users/${row.id}`)}>
        <Avatar firstName={row.firstName} lastName={row.lastName} size="sm" isOnline={row.status === 'Active'} />
        <div>
          <div className="user-name">{row.firstName} {row.lastName}</div>
          <div className="user-email">{row.email}</div>
        </div>
      </div>
    ), sortable: true },
    { label: 'Role', key: 'role', render: (row) => <span className={`role-badge role-${row.role.toLowerCase()}`}>{row.role}</span> },
    { label: 'Status', key: 'status', render: (row) => (
      <span className={`user-status ${row.status.toLowerCase()}`}>
        {row.status}
      </span>
    )},
    { label: 'Last Login', key: 'lastLogin' },
    { label: 'Actions', key: 'actions', render: () => (
      <div className="table-actions">
        <button className="icon-btn edit-btn" title="Edit"><MdEdit /></button>
        <button className="icon-btn warn-btn" title="Suspend"><MdBlock /></button>
        <button className="icon-btn danger-btn" title="Delete"><MdDelete /></button>
      </div>
    )}
  ];

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage system users and roles</p>
        </div>
        <Button variant="primary" icon={<MdPersonAdd />}>Add User</Button>
      </div>

      <div className="toolbar glass">
        <SearchBar onSearch={setSearch} placeholder="Search users by name or email..." />
        <div className="toolbar-actions">
          <select className="filter-select">
            <option>All Roles</option>
            <option>Admin</option>
            <option>Manager</option>
            <option>User</option>
          </select>
        </div>
      </div>

      <Table columns={columns} data={filtered} />
    </div>
  );
};

export default Users;
