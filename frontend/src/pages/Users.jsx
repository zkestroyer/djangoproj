import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdPersonAdd, MdBlock, MdDelete, MdEdit, MdCheckCircle, MdCancel } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import Table from '../components/Common/Table';
import SearchBar from '../components/Common/SearchBar';
import Avatar from '../components/Common/Avatar';
import Modal from '../components/Common/Modal';
import UserForm from '../components/Users/UserForm';
import { getUsers, createUser, updateUser, deleteUser, suspendUser, getPendingApprovals, approveUser, rejectUser } from '../api/users';
import { useAuth } from '../contexts/AuthContext';
import './Users.css';

const Users = () => {
  const [activeTab, setActiveTab] = useState('active'); // 'active' or 'pending'
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
    if (user?.role === 'super_admin') {
      fetchPendingUsers();
    }
  }, [user]);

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

  const fetchPendingUsers = async () => {
    try {
      const res = await getPendingApprovals();
      setPendingUsers(res.data);
    } catch (err) {
      toast.error('Failed to fetch pending approvals');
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

  const handleApprove = async (id) => {
    try {
      await approveUser(id);
      toast.success('User approved successfully');
      fetchPendingUsers();
      fetchUsers();
    } catch (err) {
      toast.error('Failed to approve user');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject this registration?')) {
      try {
        await rejectUser(id);
        toast.success('User rejected');
        fetchPendingUsers();
      } catch (err) {
        toast.error('Failed to reject user');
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

  const filteredActive = users.filter(u => 
    `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );
  
  const filteredPending = pendingUsers.filter(u => 
    `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const activeColumns = [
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
  
  const pendingColumns = [
    { label: 'User', key: 'user', render: (row) => (
      <div className="user-cell">
        <Avatar firstName={row.first_name} lastName={row.last_name} size="sm" />
        <div>
          <div className="user-name">{row.first_name} {row.last_name}</div>
          <div className="user-email">{row.email}</div>
        </div>
      </div>
    )},
    { label: 'Role', key: 'role', render: (row) => <span className={`role-badge role-${row.role.toLowerCase()}`}>{row.role.replace('_', ' ')}</span> },
    { label: 'Requested', key: 'date_joined', render: (row) => new Date(row.date_joined).toLocaleDateString() },
    { label: 'Actions', key: 'actions', render: (row) => (
      <div className="table-actions">
        <button className="icon-btn" style={{ color: 'var(--success)' }} title="Approve" onClick={(e) => { e.stopPropagation(); handleApprove(row.id); }}><MdCheckCircle size={20}/></button>
        <button className="icon-btn danger-btn" title="Reject" onClick={(e) => { e.stopPropagation(); handleReject(row.id); }}><MdCancel size={20}/></button>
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
        
        {user?.role === 'super_admin' && (
          <div className="tabs-container" style={{ display: 'flex', gap: '10px', marginLeft: 'auto' }}>
            <Button 
              variant={activeTab === 'active' ? 'primary' : 'outline'} 
              onClick={() => setActiveTab('active')}
            >
              Active Users
            </Button>
            <Button 
              variant={activeTab === 'pending' ? 'primary' : 'outline'} 
              onClick={() => setActiveTab('pending')}
            >
              Pending Approvals {pendingUsers.length > 0 && `(${pendingUsers.length})`}
            </Button>
          </div>
        )}
      </div>

      <Table 
        columns={activeTab === 'active' ? activeColumns : pendingColumns} 
        data={activeTab === 'active' ? filteredActive : filteredPending} 
        loading={loading} 
      />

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
