import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Dialog from '../components/ui/Dialog';
import Tabs from '../components/ui/Tabs';
import { 
  Plus, 
  FolderOpen, 
  Image, 
  Clock, 
  Users,
  Search,
  Filter,
  MoreHorizontal,
  Camera
} from 'lucide-react';

function Dashboard() {
  const { state, actions } = useApp();
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('projects');

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!projectName.trim()) return;
    
    const project = actions.createProject({
      projectName: projectName.trim(),
      description: projectDescription.trim(),
    });
    
    setProjectName('');
    setProjectDescription('');
    setShowCreateProject(false);
    
    // Navigate to the new project
    window.location.href = `/project/${project.projectId}`;
  };

  const filteredProjects = state.projects.filter(project =>
    project.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVisuals = state.visuals.filter(visual =>
    visual.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const recentVisuals = state.visuals
    .sort((a, b) => new Date(b.captureTimestamp) - new Date(a.captureTimestamp))
    .slice(0, 6);

  const handleQuickCapture = () => {
    // Simulate browser extension capture
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Create a mock screenshot with gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#6366f1');
    gradient.addColorStop(1, '#8b5cf6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // Add some mock content
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.fillText('Quick Capture Screenshot', 230, 300);
    ctx.font = '16px Arial';
    ctx.fillText('Captured on ' + new Date().toLocaleString(), 280, 330);
    
    const imageUrl = canvas.toDataURL('image/png');
    
    const visual = actions.addVisual({
      projectId: null, // Unassigned
      imageUrl,
      captureType: 'screenshot',
      tags: ['quick-capture', 'unassigned']
    });
    
    actions.setCurrentVisual(visual);
    window.location.href = `/visual/${visual.visualId}`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text">Dashboard</h1>
          <p className="text-muted">Manage your visual feedback projects</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Button onClick={handleQuickCapture} variant="outline">
            <Camera className="w-4 h-4 mr-2" />
            Quick Capture
          </Button>
          <Button onClick={() => setShowCreateProject(true)}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <FolderOpen className="w-8 h-8 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted">Projects</p>
              <p className="text-2xl font-semibold text-text">{state.projects.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Image className="w-8 h-8 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted">Visuals</p>
              <p className="text-2xl font-semibold text-text">{state.visuals.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="w-8 h-8 text-blue-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted">Annotations</p>
              <p className="text-2xl font-semibold text-text">{state.annotations.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted">This Week</p>
              <p className="text-2xl font-semibold text-text">
                {state.visuals.filter(v => {
                  const weekAgo = new Date();
                  weekAgo.setDate(weekAgo.getDate() - 7);
                  return new Date(v.captureTimestamp) > weekAgo;
                }).length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
          <Input
            placeholder="Search projects and visuals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="projects" onValueChange={setActiveTab}>
        <Tabs.List>
          <Tabs.Trigger value="projects">Projects</Tabs.Trigger>
          <Tabs.Trigger value="visuals">All Visuals</Tabs.Trigger>
          <Tabs.Trigger value="recent">Recent</Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="projects">
          {filteredProjects.length === 0 ? (
            <Card className="p-12 text-center">
              <FolderOpen className="w-12 h-12 text-muted mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text mb-2">No projects yet</h3>
              <p className="text-muted mb-4">Create your first project to start organizing visual feedback</p>
              <Button onClick={() => setShowCreateProject(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <Link key={project.projectId} to={`/project/${project.projectId}`}>
                  <Card className="p-6 hover:shadow-card transition-shadow duration-200 cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-text mb-2">{project.projectName}</h3>
                        {project.description && (
                          <p className="text-muted text-sm line-clamp-2">{project.description}</p>
                        )}
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span>
                        {state.visuals.filter(v => v.projectId === project.projectId).length} visuals
                      </span>
                      <span>
                        {new Date(project.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </Tabs.Content>

        <Tabs.Content value="visuals">
          {filteredVisuals.length === 0 ? (
            <Card className="p-12 text-center">
              <Image className="w-12 h-12 text-muted mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text mb-2">No visuals found</h3>
              <p className="text-muted mb-4">Start capturing screenshots to see them here</p>
              <Button onClick={handleQuickCapture}>
                <Camera className="w-4 h-4 mr-2" />
                Capture Now
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredVisuals.map((visual) => (
                <Link key={visual.visualId} to={`/visual/${visual.visualId}`}>
                  <Card className="overflow-hidden hover:shadow-card transition-shadow duration-200 cursor-pointer">
                    <div className="aspect-video bg-gray-100 relative">
                      <img
                        src={visual.imageUrl}
                        alt="Visual capture"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <span className="bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                          {visual.captureType}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {visual.tags?.slice(0, 2).map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-muted px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                        {visual.tags?.length > 2 && (
                          <span className="text-xs text-muted">+{visual.tags.length - 2}</span>
                        )}
                      </div>
                      <p className="text-sm text-muted">
                        {new Date(visual.captureTimestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </Tabs.Content>

        <Tabs.Content value="recent">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentVisuals.map((visual) => (
              <Link key={visual.visualId} to={`/visual/${visual.visualId}`}>
                <Card className="overflow-hidden hover:shadow-card transition-shadow duration-200 cursor-pointer">
                  <div className="aspect-video bg-gray-100 relative">
                    <img
                      src={visual.imageUrl}
                      alt="Visual capture"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-1 mb-2">
                      {visual.tags?.slice(0, 3).map((tag, index) => (
                        <span key={index} className="text-xs bg-gray-100 text-muted px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-muted">
                      {new Date(visual.captureTimestamp).toLocaleString()}
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Tabs.Content>
      </Tabs>

      {/* Create Project Dialog */}
      <Dialog
        isOpen={showCreateProject}
        onClose={() => setShowCreateProject(false)}
        title="Create New Project"
      >
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            variant="withLabel"
            label="Project Name"
            placeholder="Enter project name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            required
          />
          
          <Input
            variant="withLabel"
            label="Description (Optional)"
            placeholder="Describe your project"
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
          />
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreateProject(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Create Project
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}

export default Dashboard;