import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { MdEdit, MdPersonAdd, MdRemoveCircleOutline, MdEmail } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import Table from '../components/Common/Table';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import Modal from '../components/Common/Modal';
import { getTeam, getTeamMembers, addMember, removeMember } from '../api/teams';
import { getUsers } from '../api/users';
import './TeamDetail.css';

const TeamDetail = () => {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddMemberModalOpen, setIsAddMemberModalOpen] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');

  useEffect(() => {
    fetchTeamData();
  }, [id]);

  const fetchTeamData = async () => {
    try {
      setLoading(true);
      const [teamRes, membersRes] = await Promise.all([
        getTeam(id),
        getTeamMembers(id)
      ]);
      setTeam(teamRes.data);
      setMembers(membersRes.data.map(m => ({ ...m.user, joined_at: m.joined_at, membership_id: m.id })));
    } catch (err) {
      toast.error('Failed to load team details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddMember = async () => {
    try {
      const res = await getUsers();
      setAllUsers(res.data.results || res.data);
      setIsAddMemberModalOpen(true);
    } catch (err) {
      toast.error('Failed to fetch users');
    }
  };

  const handleAddMember = async () => {
    if (!selectedUser) return;
    try {
      await addMember(id, selectedUser);
      toast.success('Member added');
      setIsAddMemberModalOpen(false);
      setSelectedUser('');
      fetchTeamData();
    } catch (err) {
      toast.error('Failed to add member');
    }
  };

  const handleRemoveMember = async (userId) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      try {
        await removeMember(id, userId);
        toast.success('Member removed');
        fetchTeamData();
      } catch (err) {
        toast.error('Failed to remove member');
      }
    }
  };
  const memberColumns = [
    { label: 'Member', key: 'member', render: (row) => (
      <div className="member-cell">
        <Avatar firstName={row.first_name} lastName={row.last_name} size="sm" />
        <div>
          <div className="member-name">{row.first_name} {row.last_name}</div>
          <div className="member-email">{row.email}</div>
        </div>
      </div>
    )},
    { label: 'Role', key: 'role', render: (row) => row.role ? row.role.replace('_', ' ') : 'N/A' },
    { label: 'Joined', key: 'joined', render: (row) => new Date(row.joined_at).toLocaleDateString() },
    { label: 'Actions', key: 'actions', render: (row) => (
      <button className="action-btn text-danger" title="Remove Member" onClick={() => handleRemoveMember(row.id)}>
        <MdRemoveCircleOutline />
      </button>
    )}
  ];

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  if (!team) return <div className="page-layout">Team not found</div>;

  return (
    <div className="page-layout">
      <div className="team-detail-header glass">
        <div className="header-main">
          <div>
            <h1 className="project-title">{team.name}</h1>
            <p className="team-desc-text">{team.description}</p>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={<MdEdit />}>Edit Team</Button>
            <Button variant="primary" icon={<MdPersonAdd />} onClick={handleOpenAddMember}>Add Member</Button>
          </div>
        </div>
      </div>

      <div className="team-detail-grid">
        <div className="team-main-col">
          <Card title={`Members (${members.length})`} noPadding>
            <Table columns={memberColumns} data={members} />
          </Card>
        </div>

        <div className="team-side-col">
          <Card title="Manager">
            {team.manager ? (
              <div className="manager-card-content">
                <Avatar firstName={team.manager.first_name} lastName={team.manager.last_name} size="lg" />
                <div className="manager-details">
                  <h4>{team.manager.first_name} {team.manager.last_name}</h4>
                  <a href={`mailto:${team.manager.email}`} className="email-link">
                    <MdEmail /> {team.manager.email}
                  </a>
                </div>
              </div>
            ) : (
              <div className="placeholder-view" style={{ padding: '20px' }}>No manager assigned</div>
            )}
          </Card>

          <Card title="Assigned Projects">
            <div className="placeholder-view">
              <p>Team's projects will appear here.</p>
            </div>
          </Card>
        </div>
      </div>

      <Modal isOpen={isAddMemberModalOpen} onClose={() => setIsAddMemberModalOpen(false)} title="Add Team Member" size="sm">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <select 
            value={selectedUser} 
            onChange={(e) => setSelectedUser(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
          >
            <option value="">Select a user...</option>
            {allUsers.map(u => (
              <option key={u.id} value={u.id}>{u.first_name} {u.last_name} ({u.email})</option>
            ))}
          </select>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <Button variant="ghost" onClick={() => setIsAddMemberModalOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleAddMember} disabled={!selectedUser}>Add</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TeamDetail;
