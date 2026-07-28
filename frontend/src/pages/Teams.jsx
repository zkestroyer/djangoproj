import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdGroupAdd } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import SearchBar from '../components/Common/SearchBar';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import Modal from '../components/Common/Modal';
import TeamForm from '../components/Teams/TeamForm';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import { getTeams, createTeam } from '../api/teams';
import './Teams.css';

const Teams = () => {
  const [search, setSearch] = useState('');
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await getTeams();
      setTeams(res.data.results || res.data);
    } catch (err) {
      toast.error('Failed to fetch teams');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTeam = async (data) => {
    try {
      await createTeam(data);
      toast.success('Team created successfully');
      setIsModalOpen(false);
      fetchTeams();
    } catch (err) {
      toast.error('Failed to create team');
      console.error(err);
    }
  };

  const filtered = teams.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) {
    return (
      <div className="page-layout">
        <div className="teams-grid">
          {Array(4).fill().map((_, i) => <Card key={i}><LoadingSkeleton variant="card" /></Card>)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Teams</h1>
          <p className="page-subtitle">Manage departments and groups</p>
        </div>
        <Button variant="primary" icon={<MdAdd />} onClick={() => setIsModalOpen(true)}>Create Team</Button>
      </div>

      <div className="toolbar glass">
        <SearchBar onSearch={setSearch} placeholder="Search teams..." />
      </div>

      <div className="teams-grid">
        {filtered.length === 0 ? (
          <div className="placeholder-view" style={{ gridColumn: '1 / -1' }}>
            <p>No teams found. Create one to get started!</p>
          </div>
        ) : (
          filtered.map(team => (
            <Card key={team.id} className="team-card" onClick={() => navigate(`/teams/${team.id}`)}>
              <div className="team-card-header">
                <h3>{team.name}</h3>
                <span className="member-count">{team.member_count || 0} Members</span>
              </div>
              <p className="team-desc">{team.description}</p>
              
              <div className="team-manager">
                <span className="label">Manager:</span>
                <div className="manager-info">
                  {team.manager ? (
                    <>
                      <Avatar firstName={team.manager.first_name} lastName={team.manager.last_name} size="sm" />
                      <span>{team.manager.first_name} {team.manager.last_name}</span>
                    </>
                  ) : (
                    <span className="unassigned">No Manager</span>
                  )}
                </div>
              </div>

              <div className="team-card-footer">
                <div className="team-members-stack">
                  {/* Assuming team members are not fully populated in list view to save bandwidth, 
                      we just show the member count for now, or fetch some basic avatars if API provides it */}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Team" size="md">
        <TeamForm 
          onSubmit={handleCreateTeam} 
          onCancel={() => setIsModalOpen(false)} 
        />
      </Modal>
    </div>
  );
};

export default Teams;
