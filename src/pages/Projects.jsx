import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, FolderOpen, Image, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from '../components/ui/Dialog'
import { useApp } from '../contexts/AppContext'

export default function Projects() {
  const { projects, addProject, getProjectVisuals } = useApp()
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newProject, setNewProject] = useState({
    projectName: '',
    description: ''
  })

  const handleCreateProject = (e) => {
    e.preventDefault()
    if (newProject.projectName.trim()) {
      addProject(newProject)
      setNewProject({ projectName: '', description: '' })
      setIsCreateDialogOpen(false)
    }
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted">
            Organize your visual feedback in project-specific boards
          </p>
        </div>
        <Button
          onClick={() => setIsCreateDialogOpen(true)}
          className="btn-primary"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const visualCount = getProjectVisuals(project.projectId).length
          return (
            <Card key={project.projectId} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FolderOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg mb-1">
                      {project.projectName}
                    </CardTitle>
                    <p className="text-sm text-muted line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted mb-4">
                  <div className="flex items-center gap-1">
                    <Image className="w-4 h-4" />
                    <span>{visualCount} visuals</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  asChild
                >
                  <Link to={`/projects/${project.projectId}`}>
                    View Project
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )
        })}

        {/* Empty state */}
        {projects.length === 0 && (
          <div className="col-span-full">
            <Card className="text-center py-12">
              <CardContent>
                <FolderOpen className="w-12 h-12 text-muted mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No projects yet</h3>
                <p className="text-muted mb-6">
                  Create your first project to start organizing your visual feedback
                </p>
                <Button
                  onClick={() => setIsCreateDialogOpen(true)}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Create Project Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogClose onClose={() => setIsCreateDialogOpen(false)} />
          </DialogHeader>
          <form onSubmit={handleCreateProject} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Project Name
              </label>
              <Input
                value={newProject.projectName}
                onChange={(e) => setNewProject({
                  ...newProject,
                  projectName: e.target.value
                })}
                placeholder="Enter project name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <Textarea
                value={newProject.description}
                onChange={(e) => setNewProject({
                  ...newProject,
                  description: e.target.value
                })}
                placeholder="Describe your project..."
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <Button type="submit" className="btn-primary flex-1">
                Create Project
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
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