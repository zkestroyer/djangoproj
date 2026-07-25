import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MdEdit, MdPersonAdd, MdRemoveCircleOutline, MdEmail } from 'react-icons/md';
import Button from '../components/Common/Button';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import Table from '../components/Common/Table';
import './TeamDetail.css';

const TeamDetail = () => {
  const { id } = useParams();

  const team = {
    name: 'Frontend Guild',
    description: 'Specialists in React, CSS, and UI/UX implementation.',
    manager: { firstName: 'Alice', lastName: 'Smith', email: 'alice@spm.com' },
    members: [
      { id: 1, firstName: 'Bob', lastName: 'Jones', role: 'Senior Developer', email: 'bob@spm.com', joined: '2022-01-15' },
      { id: 2, firstName: 'Charlie', lastName: 'Brown', role: 'UI Designer', email: 'charlie@spm.com', joined: '2023-05-10' },
      { id: 3, firstName: 'Diana', lastName: 'Prince', role: 'Developer', email: 'diana@spm.com', joined: '2023-08-01' },
    ],
    projects: [
      { id: 1, name: 'Alpha Platform', status: 'In Progress' },
      { id: 2, name: 'Gamma Mobile', status: 'Pending' }
    ]
  };

  const memberColumns = [
    { label: 'Member', key: 'member', render: (row) => (
      <div className="member-cell">
        <Avatar firstName={row.firstName} lastName={row.lastName} size="sm" />
        <div>
          <div className="member-name">{row.firstName} {row.lastName}</div>
          <div className="member-email">{row.email}</div>
        </div>
      </div>
    )},
    { label: 'Role', key: 'role' },
    { label: 'Joined', key: 'joined' },
    { label: 'Actions', key: 'actions', render: () => (
      <button className="action-btn text-danger" title="Remove Member"><MdRemoveCircleOutline /></button>
    )}
  ];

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
            <Button variant="primary" icon={<MdPersonAdd />}>Add Member</Button>
          </div>
        </div>
      </div>

      <div className="team-detail-grid">
        <div className="team-main-col">
          <Card title={`Members (${team.members.length})`} noPadding>
            <Table columns={memberColumns} data={team.members} />
          </Card>
        </div>

        <div className="team-side-col">
          <Card title="Manager">
            <div className="manager-card-content">
              <Avatar firstName={team.manager.firstName} lastName={team.manager.lastName} size="lg" />
              <div className="manager-details">
                <h4>{team.manager.firstName} {team.manager.lastName}</h4>
                <a href={`mailto:${team.manager.email}`} className="email-link">
                  <MdEmail /> {team.manager.email}
                </a>
              </div>
            </div>
          </Card>

          <Card title="Assigned Projects">
            <div className="assigned-projects">
              {team.projects.map(p => (
                <div key={p.id} className="project-item">
                  <span className="project-name">{p.name}</span>
                  <span className="project-status">{p.status}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeamDetail;
