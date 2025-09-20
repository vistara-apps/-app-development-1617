import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import { 
  ArrowLeft, 
  Download, 
  Share,
  MessageCircle,
  Square,
  Circle,
  MousePointer,
  Type,
  Trash2,
  Save,
  Plus,
  Edit,
  X
} from 'lucide-react';

function VisualEditor() {
  const { visualId } = useParams();
  const { state, actions } = useApp();
  const [selectedTool, setSelectedTool] = useState('pointer');
  const [isDrawing, setIsDrawing] = useState(false);
  const [showAddComment, setShowAddComment] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentPosition, setCommentPosition] = useState({ x: 0, y: 0 });
  const [editingTags, setEditingTags] = useState(false);
  const [tagInput, setTagInput] = useState('');
  
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const containerRef = useRef(null);
  
  const visual = state.visuals.find(v => v.visualId === visualId);
  const visualAnnotations = state.annotations.filter(a => a.visualId === visualId);
  const currentProject = visual?.projectId 
    ? state.projects.find(p => p.projectId === visual.projectId)
    : null;

  useEffect(() => {
    if (visual) {
      actions.setCurrentVisual(visual);
    }
  }, [visual, actions]);

  useEffect(() => {
    if (visual) {
      setTagInput(visual.tags?.join(', ') || '');
    }
  }, [visual]);

  const tools = [
    { id: 'pointer', icon: MousePointer, label: 'Select' },
    { id: 'rectangle', icon: Square, label: 'Rectangle' },
    { id: 'circle', icon: Circle, label: 'Circle' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'comment', icon: MessageCircle, label: 'Comment' },
  ];

  const handleCanvasClick = (e) => {
    if (!canvasRef.current || !imageRef.current) return;
    
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    if (selectedTool === 'comment') {
      setCommentPosition({ x, y });
      setShowAddComment(true);
    } else if (selectedTool === 'rectangle' || selectedTool === 'circle') {
      const annotation = actions.addAnnotation({
        visualId: visual.visualId,
        type: selectedTool,
        content: '',
        position: { x, y, width: 10, height: 10 },
      });
    }
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    actions.addAnnotation({
      visualId: visual.visualId,
      type: 'comment',
      content: commentText.trim(),
      position: commentPosition,
    });
    
    setCommentText('');
    setShowAddComment(false);
    setSelectedTool('pointer');
  };

  const handleSaveTags = () => {
    const tags = tagInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);
    
    // In a real app, this would update the visual's tags
    console.log('Saving tags:', tags);
    setEditingTags(false);
  };

  const handleDeleteAnnotation = (annotationId) => {
    actions.deleteAnnotation(annotationId);
  };

  if (!visual) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-text mb-4">Visual not found</h1>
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
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to={currentProject ? `/project/${currentProject.projectId}` : '/'}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-text">Visual Editor</h1>
            {currentProject && (
              <p className="text-muted">
                <Link 
                  to={`/project/${currentProject.projectId}`}
                  className="hover:text-primary"
                >
                  {currentProject.projectName}
                </Link>
                {' • '}
                {new Date(visual.captureTimestamp).toLocaleString()}
              </p>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Toolbar */}
        <div className="lg:col-span-1">
          <Card className="p-4 space-y-4">
            <h3 className="font-semibold text-text mb-3">Tools</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {tools.map((tool) => {
                const Icon = tool.icon;
                const isActive = selectedTool === tool.id;
                
                return (
                  <button
                    key={tool.id}
                    onClick={() => setSelectedTool(tool.id)}
                    className={`flex items-center space-x-2 p-3 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-muted hover:text-text hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{tool.label}</span>
                  </button>
                );
              })}
            </div>
            
            <hr className="border-gray-200" />
            
            {/* Tags Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text">Tags</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditingTags(!editingTags)}
                >
                  <Edit className="w-3 h-3" />
                </Button>
              </div>
              
              {editingTags ? (
                <div className="space-y-2">
                  <Input
                    placeholder="Enter tags separated by commas"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                  />
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={handleSaveTags}>
                      <Save className="w-3 h-3 mr-1" />
                      Save
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setEditingTags(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1">
                  {visual.tags?.map((tag, index) => (
                    <span 
                      key={index} 
                      className="text-xs bg-gray-100 text-muted px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                  {(!visual.tags || visual.tags.length === 0) && (
                    <span className="text-xs text-muted">No tags</span>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Canvas Area */}
        <div className="lg:col-span-2">
          <Card className="p-4">
            <div 
              ref={containerRef}
              className="relative bg-gray-50 rounded-lg overflow-hidden"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                ref={imageRef}
                src={visual.imageUrl}
                alt="Visual for annotation"
                className="w-full h-full object-contain"
              />
              
              {/* Canvas for annotations */}
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="absolute inset-0 w-full h-full cursor-crosshair"
                style={{ cursor: selectedTool === 'pointer' ? 'default' : 'crosshair' }}
              />
              
              {/* Annotation overlays */}
              {visualAnnotations.map((annotation) => (
                <div
                  key={annotation.annotationId}
                  className="absolute group"
                  style={{
                    left: `${annotation.position.x}%`,
                    top: `${annotation.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {annotation.type === 'comment' && (
                    <div className="bg-accent text-white p-2 rounded-lg shadow-lg max-w-xs">
                      <div className="flex items-start justify-between">
                        <p className="text-sm">{annotation.content}</p>
                        <button
                          onClick={() => handleDeleteAnnotation(annotation.annotationId)}
                          className="ml-2 text-white hover:text-red-200 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs opacity-75 mt-1">
                        {new Date(annotation.createdAt).toLocaleString()}
                      </p>
                    </div>
                  )}
                  
                  {annotation.type === 'rectangle' && (
                    <div 
                      className="border-2 border-accent bg-accent bg-opacity-20 group-hover:bg-opacity-30 transition-colors"
                      style={{
                        width: `${annotation.position.width}%`,
                        height: `${annotation.position.height}%`,
                      }}
                    >
                      <button
                        onClick={() => handleDeleteAnnotation(annotation.annotationId)}
                        className="absolute top-1 right-1 text-accent hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  
                  {annotation.type === 'circle' && (
                    <div 
                      className="border-2 border-accent bg-accent bg-opacity-20 rounded-full group-hover:bg-opacity-30 transition-colors"
                      style={{
                        width: `${annotation.position.width}%`,
                        height: `${annotation.position.width}%`,
                      }}
                    >
                      <button
                        onClick={() => handleDeleteAnnotation(annotation.annotationId)}
                        className="absolute top-1 right-1 text-accent hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {showAddComment && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <form onSubmit={handleAddComment} className="space-y-3">
                  <Textarea
                    label="Add Comment"
                    placeholder="Enter your feedback or comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    rows={3}
                    required
                  />
                  <div className="flex space-x-2">
                    <Button type="submit" size="sm">
                      <Plus className="w-3 h-3 mr-1" />
                      Add Comment
                    </Button>
                    <Button 
                      type="button"
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setShowAddComment(false);
                        setCommentText('');
                        setSelectedTool('pointer');
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </Card>
        </div>

        {/* Annotations Panel */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text">
                Annotations ({visualAnnotations.length})
              </h3>
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {visualAnnotations.length === 0 ? (
                <p className="text-muted text-sm text-center py-8">
                  No annotations yet. Use the tools to add feedback.
                </p>
              ) : (
                visualAnnotations.map((annotation) => (
                  <div key={annotation.annotationId} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs bg-gray-200 text-muted px-2 py-1 rounded">
                        {annotation.type}
                      </span>
                      <button
                        onClick={() => handleDeleteAnnotation(annotation.annotationId)}
                        className="text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    
                    {annotation.content && (
                      <p className="text-sm text-text mb-2">{annotation.content}</p>
                    )}
                    
                    <p className="text-xs text-muted">
                      {new Date(annotation.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default VisualEditor;