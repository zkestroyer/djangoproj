import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdPersonAdd, MdBlock, MdDelete, MdEdit } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import Table from '../components/Common/Table';
import SearchBar from '../components/Common/SearchBar';
import Avatar from '../components/Common/Avatar';
import Modal from '../components/Common/Modal';
import UserForm from '../components/Users/UserForm';
import { getUsers, createUser, updateUser, deleteUser, suspendUser } from '../api/users';
import './Users.css';

const Users = () => {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data.results || res.data);
    } catch (err) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (data) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data);
        toast.success('User updated successfully');
      } else {
        await createUser(data);
        toast.success('User created successfully');
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      toast.error(editingUser ? 'Failed to update user' : 'Failed to create user');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id);
        toast.success('User deleted');
        fetchUsers();
      } catch (err) {
        toast.error('Failed to delete user');
      }
    }
  };

  const handleSuspend = async (id) => {
    if (window.confirm('Are you sure you want to suspend this user?')) {
      try {
        await suspendUser(id);
        toast.success('User suspended');
        fetchUsers();
      } catch (err) {
        toast.error('Failed to suspend user');
      }
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const filtered = users.filter(u => 
    `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { label: 'User', key: 'user', render: (row) => (
      <div className="user-cell" onClick={() => navigate(`/users/${row.id}`)}>
        <Avatar firstName={row.first_name} lastName={row.last_name} size="sm" isOnline={row.is_active !== false} />
        <div>
          <div className="user-name">{row.first_name} {row.last_name}</div>
          <div className="user-email">{row.email}</div>
        </div>
      </div>
    ), sortable: true },
    { label: 'Role', key: 'role', render: (row) => <span className={`role-badge role-${row.role.toLowerCase()}`}>{row.role.replace('_', ' ')}</span> },
    { label: 'Status', key: 'status', render: (row) => (
      <span className={`user-status ${row.is_active !== false ? 'active' : 'suspended'}`}>
        {row.is_active !== false ? 'Active' : 'Suspended'}
      </span>
    )},
    { label: 'Joined', key: 'date_joined', render: (row) => new Date(row.date_joined).toLocaleDateString() },
    { label: 'Actions', key: 'actions', render: (row) => (
      <div className="table-actions">
        <button className="icon-btn edit-btn" title="Edit" onClick={(e) => { e.stopPropagation(); openEditModal(row); }}><MdEdit /></button>
        <button className="icon-btn warn-btn" title="Suspend" onClick={(e) => { e.stopPropagation(); handleSuspend(row.id); }}><MdBlock /></button>
        <button className="icon-btn danger-btn" title="Delete" onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}><MdDelete /></button>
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
        <Button variant="primary" icon={<MdPersonAdd />} onClick={openCreateModal}>Add User</Button>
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

      <Table columns={columns} data={filtered} loading={loading} />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingUser ? "Edit User" : "Add New User"} 
        size="md"
      >
        <UserForm 
          onSubmit={handleCreateUser} 
          onCancel={() => setIsModalOpen(false)} 
          initialData={editingUser}
        />
      </Modal>
    </div>
  );
};

export default Users;
