import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdEdit, MdArchive, MdPeople, MdAttachFile, MdAccessTime } from 'react-icons/md';
import { toast } from 'react-hot-toast';
import Button from '../components/Common/Button';
import StatusBadge from '../components/Common/StatusBadge';
import PriorityBadge from '../components/Common/PriorityBadge';
import Avatar from '../components/Common/Avatar';
import Card from '../components/Common/Card';
import LoadingSkeleton from '../components/Common/LoadingSkeleton';
import { getProject, archiveProject } from '../api/projects';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await getProject(id);
      setProject(res.data);
    } catch (err) {
      toast.error('Failed to load project details');
    } finally {
      setLoading(false);
    }
  };

  const handleArchive = async () => {
    if (window.confirm('Are you sure you want to archive this project?')) {
      try {
        await archiveProject(id);
        toast.success('Project archived');
        navigate('/projects');
      } catch (err) {
        toast.error('Failed to archive project');
      }
    }
  };

  const tabs = ['Overview', 'Tasks', 'Team', 'Milestones', 'Files', 'Activity'];

  if (loading) {
    return (
      <div className="page-layout">
        <LoadingSkeleton variant="card" />
      </div>
    );
  }

  if (!project) return <div className="page-layout">Project not found</div>;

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
            <Button variant="outline" icon={<MdArchive />} onClick={handleArchive}>Archive</Button>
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
                      <span className="value">{project.start_date || 'TBD'} to {project.end_date || 'TBD'}</span>
                    </div>
                  </li>
                  <li>
                    <span className="details-icon">$</span>
                    <div className="details-text">
                      <span className="label">Budget</span>
                      <span className="value">{project.budget ? `$${project.budget}` : 'N/A'}</span>
                    </div>
                  </li>
                </ul>
              </Card>

              <Card title="Team Info" action={<Button variant="ghost" size="sm" onClick={() => navigate(project.team ? `/teams/${project.team.id}` : '/teams')}>View Team</Button>}>
                {project.team ? (
                  <div className="team-list">
                    <p><strong>Team:</strong> {project.team.name}</p>
                    <p><strong>Members:</strong> {project.team.member_count}</p>
                    {project.team.manager && (
                       <div className="team-member-row" style={{ marginTop: '10px' }}>
                         <Avatar firstName={project.team.manager.first_name} lastName={project.team.manager.last_name} size="sm" />
                         <div className="member-info">
                           <span className="name">{project.team.manager.first_name} {project.team.manager.last_name}</span>
                           <span className="role">Manager</span>
                         </div>
                       </div>
                    )}
                  </div>
                ) : (
                  <p>No team assigned.</p>
                )}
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
