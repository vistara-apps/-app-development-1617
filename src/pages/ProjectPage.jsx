import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import { 
  ArrowLeft, 
  Camera, 
  Plus, 
  Grid, 
  List,
  Search,
  Settings,
  Share,
  Users,
  MessageCircle
} from 'lucide-react';

function ProjectPage() {
  const { projectId } = useParams();
  const { state, actions } = useApp();
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  
  const project = state.projects.find(p => p.projectId === projectId);
  const projectVisuals = state.visuals.filter(v => v.projectId === projectId);
  const projectAnnotations = state.annotations.filter(a => 
    projectVisuals.some(v => v.visualId === a.visualId)
  );

  useEffect(() => {
    if (project) {
      actions.setCurrentProject(project);
    }
  }, [project, actions]);

  const handleQuickCapture = () => {
    // Simulate browser extension capture for this project
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;
    
    // Create a mock screenshot with project-specific styling
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#10b981');
    gradient.addColorStop(1, '#3b82f6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);
    
    // Add project info
    ctx.fillStyle = 'white';
    ctx.font = '24px Arial';
    ctx.fillText(`${project.projectName} Capture`, 200, 280);
    ctx.font = '16px Arial';
    ctx.fillText('Captured on ' + new Date().toLocaleString(), 250, 320);
    
    const imageUrl = canvas.toDataURL('image/png');
    
    const visual = actions.addVisual({
      projectId: project.projectId,
      imageUrl,
      captureType: 'screenshot',
      tags: ['project-capture', project.projectName.toLowerCase().replace(/\s+/g, '-')]
    });
    
    actions.setCurrentVisual(visual);
    window.location.href = `/visual/${visual.visualId}`;
  };

  const filteredVisuals = projectVisuals.filter(visual =>
    visual.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text mb-4">Project not found</h1>
        <Link to="/">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-text">{project.projectName}</h1>
          {project.description && (
            <p className="text-muted mt-1">{project.description}</p>
          )}
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Camera className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted">Visuals</p>
              <p className="text-lg font-semibold text-text">{projectVisuals.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-muted">Annotations</p>
              <p className="text-lg font-semibold text-text">{projectAnnotations.length}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-muted">Collaborators</p>
              <p className="text-lg font-semibold text-text">1</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Share className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-muted">Created</p>
              <p className="text-lg font-semibold text-text">
                {new Date(project.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
            <Input
              placeholder="Search visuals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          
          <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-muted hover:text-text'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-muted hover:text-text'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button onClick={handleQuickCapture}>
            <Camera className="w-4 h-4 mr-2" />
            Capture
          </Button>
        </div>
      </div>

      {/* Visual Board */}
      {filteredVisuals.length === 0 ? (
        <Card className="p-12 text-center">
          <Camera className="w-16 h-16 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text mb-2">No visuals yet</h3>
          <p className="text-muted mb-6">
            Start capturing screenshots and videos to populate this project board
          </p>
          <Button onClick={handleQuickCapture}>
            <Camera className="w-4 h-4 mr-2" />
            Capture First Visual
          </Button>
        </Card>
      ) : (
        <div className={
          viewMode === 'grid' 
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
            : 'space-y-4'
        }>
          {filteredVisuals.map((visual) => {
            const visualAnnotations = state.annotations.filter(a => a.visualId === visual.visualId);
            
            if (viewMode === 'list') {
              return (
                <Link key={visual.visualId} to={`/visual/${visual.visualId}`}>
                  <Card className="p-4 hover:shadow-card transition-shadow duration-200 cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={visual.imageUrl}
                          alt="Visual thumbnail"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap gap-1 mb-2">
                          {visual.tags?.slice(0, 3).map((tag, index) => (
                            <span key={index} className="text-xs bg-gray-100 text-muted px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-sm text-muted mb-1">
                          {visual.captureType} • {new Date(visual.captureTimestamp).toLocaleString()}
                        </p>
                        <p className="text-xs text-muted">
                          {visualAnnotations.length} annotation{visualAnnotations.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            }
            
            return (
              <Link key={visual.visualId} to={`/visual/${visual.visualId}`}>
                <Card className="overflow-hidden hover:shadow-card transition-shadow duration-200 cursor-pointer group">
                  <div className="aspect-video bg-gray-100 relative">
                    <img
                      src={visual.imageUrl}
                      alt="Visual capture"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                        {visual.captureType}
                      </span>
                    </div>
                    {visualAnnotations.length > 0 && (
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-accent text-white text-xs px-2 py-1 rounded flex items-center">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          {visualAnnotations.length}
                        </span>
                      </div>
                    )}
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
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ProjectPage;