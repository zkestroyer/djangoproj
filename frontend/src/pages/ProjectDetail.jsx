import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { MdEdit, MdArchive, MdPeople, MdAttachFile, MdAccessTime } from 'react-icons/md';
import Button from '../components/Common/Button';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const project = {
    name: 'Alpha Platform',
    status: 'in_progress',
    priority: 'high',
    description: 'This is the main application refactor project. We are migrating the legacy architecture to a modern React frontend with a Django backend.',
    startDate: '2023-10-01',
    endDate: '2024-03-31',
    budget: '$50,000',
    progress: 65,
    team: [
      { id: 1, firstName: 'Alice', lastName: 'Smith', role: 'Project Manager' },
      { id: 2, firstName: 'Bob', lastName: 'Jones', role: 'Frontend Developer' },
      { id: 3, firstName: 'Charlie', lastName: 'Brown', role: 'Backend Developer' }
    ]
  };

  const tabs = ['Overview', 'Tasks', 'Team', 'Milestones', 'Files', 'Activity'];

  return (
    <div className="page-layout">
      <div className="project-detail-header glass">
        <div className="header-main">
          <div className="title-section">
            <h1 className="project-title">{project.name}</h1>
            <div className="badges">
              <StatusBadge status={project.status} />
              <PriorityBadge priority={project.priority} />
            </div>
          </div>
          <div className="header-actions">
            <Button variant="outline" icon={<MdEdit />}>Edit</Button>
            <Button variant="outline" icon={<MdArchive />}>Archive</Button>
          </div>
        </div>

        <div className="project-tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab.toLowerCase() ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.toLowerCase())}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="project-content">
        {activeTab === 'overview' && (
          <div className="overview-grid">
            <div className="overview-main">
              <Card title="Description">
                <p className="project-desc-full">{project.description}</p>
              </Card>
              
              <Card title="Progress">
                <div className="progress-details">
                  <div className="progress-text">
                    <span className="text-large">{project.progress}% Completed</span>
                  </div>
                  <div className="progress-bar large">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="overview-sidebar">
              <Card title="Project Details">
                <ul className="details-list">
                  <li>
                    <MdAccessTime className="details-icon" />
                    <div className="details-text">
                      <span className="label">Timeline</span>
                      <span className="value">{project.startDate} to {project.endDate}</span>
                    </div>
                  </li>
                  <li>
                    <span className="details-icon">$</span>
                    <div className="details-text">
                      <span className="label">Budget</span>
                      <span className="value">{project.budget}</span>
                    </div>
                  </li>
                </ul>
              </Card>

              <Card title={`Team (${project.team.length})`} action={<Button variant="ghost" size="sm">Manage</Button>}>
                <div className="team-list">
                  {project.team.map(member => (
                    <div className="team-member-row" key={member.id}>
                      <Avatar firstName={member.firstName} lastName={member.lastName} size="sm" />
                      <div className="member-info">
                        <span className="name">{member.firstName} {member.lastName}</span>
                        <span className="role">{member.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
        
        {activeTab !== 'overview' && (
          <div className="tab-placeholder glass">
            <h2>{tabs.find(t => t.toLowerCase() === activeTab)} Tab Content</h2>
            <p>Content for this section goes here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
