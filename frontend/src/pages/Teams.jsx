import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdGroupAdd } from 'react-icons/md';
import Button from '../components/Common/Button';
import SearchBar from '../components/Common/SearchBar';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import './Teams.css';

const mockTeams = [
  { id: 1, name: 'Frontend Guild', description: 'React & UI experts', manager: { f: 'Alice', l: 'Smith' }, count: 8, members: [{f:'A',l:'S'},{f:'B',l:'J'},{f:'C',l:'B'}] },
  { id: 2, name: 'Backend Masters', description: 'Django & DB engineers', manager: { f: 'Bob', l: 'Jones' }, count: 5, members: [{f:'B',l:'J'},{f:'D',l:'W'}] },
];

const Teams = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = mockTeams.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="page-layout">
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Teams</h1>
          <p className="page-subtitle">Manage departments and groups</p>
        </div>
        <Button variant="primary" icon={<MdAdd />}>Create Team</Button>
      </div>

      <div className="toolbar glass">
        <SearchBar onSearch={setSearch} placeholder="Search teams..." />
      </div>

      <div className="teams-grid">
        {filtered.map(team => (
          <Card key={team.id} className="team-card" onClick={() => navigate(`/teams/${team.id}`)}>
            <div className="team-card-header">
              <h3>{team.name}</h3>
              <span className="member-count">{team.count} Members</span>
            </div>
            <p className="team-desc">{team.description}</p>
            
            <div className="team-manager">
              <span className="label">Manager:</span>
              <div className="manager-info">
                <Avatar firstName={team.manager.f} lastName={team.manager.l} size="sm" />
                <span>{team.manager.f} {team.manager.l}</span>
              </div>
            </div>

            <div className="team-card-footer">
              <div className="team-members-stack">
                {team.members.map((m, i) => (
                  <Avatar key={i} firstName={m.f} lastName={m.l} size="sm" className="stacked-avatar" />
                ))}
                {team.count > 3 && <div className="avatar-more">+{team.count - 3}</div>}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Teams;
