import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Plus, Upload, Tag, Calendar, MessageSquare, ArrowLeft, Image as ImageIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '../components/ui/Dialog'
import { useApp } from '../contexts/AppContext'

export default function ProjectDetail() {
  const { projectId } = useParams()
  const { projects, getProjectVisuals, getVisualAnnotations, addVisual } = useApp()
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [newVisual, setNewVisual] = useState({
    imageUrl: '',
    tags: '',
    captureType: 'screenshot'
  })

  const project = projects.find(p => p.projectId === projectId)
  const visuals = getProjectVisuals(projectId)

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold mb-2">Project not found</h2>
        <Link to="/projects" className="text-primary hover:underline">
          Back to Projects
        </Link>
      </div>
    )
  }

  const handleAddVisual = (e) => {
    e.preventDefault()
    if (newVisual.imageUrl.trim()) {
      addVisual({
        ...newVisual,
        projectId,
        tags: newVisual.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      })
      setNewVisual({ imageUrl: '', tags: '', captureType: 'screenshot' })
      setIsUploadDialogOpen(false)
    }
  }

  // Sample image URLs for demo
  const sampleImages = [
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600',
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600',
    'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=800&h=600'
  ]

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/projects">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{project.projectName}</h1>
          <p className="text-muted">{project.description}</p>
        </div>
        <Button
          onClick={() => setIsUploadDialogOpen(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Visual
        </Button>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <ImageIcon className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">{visuals.length}</p>
                <p className="text-sm text-muted">Visuals</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">
                  {visuals.reduce((acc, visual) => acc + getVisualAnnotations(visual.visualId).length, 0)}
                </p>
                <p className="text-sm text-muted">Annotations</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">{new Date(project.createdAt).toLocaleDateString()}</p>
                <p className="text-sm text-muted">Created</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Gallery */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Visual Gallery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visuals.map((visual) => {
            const annotationCount = getVisualAnnotations(visual.visualId).length
            return (
              <Card key={visual.visualId} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={visual.imageUrl}
                    alt="Visual capture"
                    className="w-full h-full object-cover"
                  />
                  {annotationCount > 0 && (
                    <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded-full">
                      {annotationCount} annotations
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex flex-wrap gap-1 mb-3">
                    {visual.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-muted mb-3">
                    Captured {new Date(visual.captureTimestamp).toLocaleDateString()}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    asChild
                  >
                    <Link to={`/editor/${visual.visualId}`}>
                      View & Annotate
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}

          {/* Empty state */}
          {visuals.length === 0 && (
            <div className="col-span-full">
              <Card className="text-center py-12">
                <CardContent>
                  <ImageIcon className="w-12 h-12 text-muted mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No visuals yet</h3>
                  <p className="text-muted mb-6">
                    Add your first visual to start collecting feedback
                  </p>
                  <Button
                    onClick={() => setIsUploadDialogOpen(true)}
                    className="btn-primary"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Visual
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Add Visual Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Visual to Project</DialogTitle>
            <DialogClose onClose={() => setIsUploadDialogOpen(false)} />
          </DialogHeader>
          <form onSubmit={handleAddVisual} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Image URL (Demo)
              </label>
              <select
                value={newVisual.imageUrl}
                onChange={(e) => setNewVisual({
                  ...newVisual,
                  imageUrl: e.target.value
                })}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm"
                required
              >
                <option value="">Select a sample image</option>
                {sampleImages.map((url, index) => (
                  <option key={index} value={url}>
                    Sample Image {index + 1}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted mt-1">
                In the full version, you would upload or capture images directly
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Tags (comma-separated)
              </label>
              <Input
                value={newVisual.tags}
                onChange={(e) => setNewVisual({
                  ...newVisual,
                  tags: e.target.value
                })}
                placeholder="e.g. homepage, header, navigation"
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="btn-primary flex-1">
                Add Visual
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsUploadDialogOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}