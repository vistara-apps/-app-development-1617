import React, { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  MessageSquare, 
  Highlight, 
  Square, 
  Circle,
  Save,
  Plus,
  Trash2
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import { useApp } from '../contexts/AppContext'

export default function VisualEditor() {
  const { visualId } = useParams()
  const { visuals, projects, getVisualAnnotations, addAnnotation } = useApp()
  const [selectedTool, setSelectedTool] = useState('comment')
  const [annotations, setAnnotations] = useState([])
  const [isAddingAnnotation, setIsAddingAnnotation] = useState(false)
  const [newAnnotation, setNewAnnotation] = useState({ content: '', position: { x: 0, y: 0 } })
  const imageRef = useRef(null)

  const visual = visuals.find(v => v.visualId === visualId)
  const project = visual ? projects.find(p => p.projectId === visual.projectId) : null
  
  useEffect(() => {
    if (visual) {
      setAnnotations(getVisualAnnotations(visualId))
    }
  }, [visual, visualId, getVisualAnnotations])

  if (!visual) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold mb-2">Visual not found</h2>
        <Link to="/projects" className="text-primary hover:underline">
          Back to Projects
        </Link>
      </div>
    )
  }

  const handleImageClick = (e) => {
    if (!isAddingAnnotation) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    setNewAnnotation({
      ...newAnnotation,
      position: { x, y }
    })
  }

  const handleSaveAnnotation = () => {
    if (newAnnotation.content.trim()) {
      addAnnotation({
        visualId,
        type: selectedTool,
        content: newAnnotation.content,
        position: newAnnotation.position
      })
      setAnnotations(getVisualAnnotations(visualId))
      setNewAnnotation({ content: '', position: { x: 0, y: 0 } })
      setIsAddingAnnotation(false)
    }
  }

  const tools = [
    { id: 'comment', label: 'Comment', icon: MessageSquare },
    { id: 'highlight', label: 'Highlight', icon: Highlight },
    { id: 'rectangle', label: 'Rectangle', icon: Square },
    { id: 'circle', label: 'Circle', icon: Circle }
  ]

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to={project ? `/projects/${project.projectId}` : '/projects'}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Visual Editor</h1>
          <p className="text-muted">
            {project?.projectName} • {visual.tags.join(', ')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Editor */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Visual Annotation</CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted">
                    {isAddingAnnotation ? 'Click on image to place annotation' : 'Select a tool to start'}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Toolbar */}
              <div className="flex flex-wrap gap-2 mb-4 p-3 bg-gray-50 rounded-lg">
                {tools.map((tool) => {
                  const Icon = tool.icon
                  return (
                    <Button
                      key={tool.id}
                      variant={selectedTool === tool.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedTool(tool.id)
                        setIsAddingAnnotation(true)
                      }}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {tool.label}
                    </Button>
                  )
                })}
              </div>

              {/* Image with Annotations */}
              <div className="relative inline-block max-w-full">
                <img
                  ref={imageRef}
                  src={visual.imageUrl}
                  alt="Visual for annotation"
                  className="max-w-full h-auto rounded-lg shadow-sm cursor-crosshair"
                  onClick={handleImageClick}
                />
                
                {/* Annotation Markers */}
                {annotations.map((annotation, index) => (
                  <div
                    key={annotation.annotationId}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{
                      left: `${annotation.position.x}%`,
                      top: `${annotation.position.y}%`
                    }}
                  >
                    <div className="relative group">
                      <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-md cursor-pointer animate-pulse" />
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block">
                        <div className="bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                          {annotation.content}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* New Annotation Marker */}
                {isAddingAnnotation && newAnnotation.position.x > 0 && (
                  <div
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                    style={{
                      left: `${newAnnotation.position.x}%`,
                      top: `${newAnnotation.position.y}%`
                    }}
                  >
                    <div className="w-4 h-4 bg-accent rounded-full border-2 border-white shadow-md animate-pulse" />
                  </div>
                )}
              </div>

              {/* New Annotation Form */}
              {isAddingAnnotation && newAnnotation.position.x > 0 && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium mb-3">Add {selectedTool}</h3>
                  <Textarea
                    value={newAnnotation.content}
                    onChange={(e) => setNewAnnotation({
                      ...newAnnotation,
                      content: e.target.value
                    })}
                    placeholder={`Enter your ${selectedTool} here...`}
                    rows={3}
                    className="mb-3"
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleSaveAnnotation} className="btn-primary">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsAddingAnnotation(false)
                        setNewAnnotation({ content: '', position: { x: 0, y: 0 } })
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Visual Info */}
          <Card>
            <CardHeader>
              <CardTitle>Visual Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="text-sm font-medium text-muted">Captured</label>
                <p className="text-sm">
                  {new Date(visual.captureTimestamp).toLocaleString()}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted">Type</label>
                <p className="text-sm capitalize">{visual.captureType}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted">Tags</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {visual.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Annotations List */}
          <Card>
            <CardHeader>
              <CardTitle>Annotations ({annotations.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {annotations.map((annotation, index) => (
                  <div
                    key={annotation.annotationId}
                    className="p-3 bg-gray-50 rounded-lg border-l-4 border-primary"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium capitalize mb-1">
                          {annotation.type}
                        </p>
                        <p className="text-sm text-gray-700 mb-2">
                          {annotation.content}
                        </p>
                        <p className="text-xs text-muted">
                          {new Date(annotation.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {annotations.length === 0 && (
                  <p className="text-muted text-center py-4 text-sm">
                    No annotations yet. Click on the image to add one!
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}