import React from 'react'
import { Link } from 'react-router-dom'
import { Camera, FolderOpen, Image, MessageSquare, Users } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useApp } from '../contexts/AppContext'

export default function Dashboard() {
  const { projects, visuals, annotations } = useApp()

  const recentVisuals = visuals.slice(-3).reverse()
  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      icon: FolderOpen,
      color: 'text-blue-600'
    },
    {
      title: 'Visual Captures',
      value: visuals.length,
      icon: Image,
      color: 'text-green-600'
    },
    {
      title: 'Annotations',
      value: annotations.length,
      icon: MessageSquare,
      color: 'text-purple-600'
    },
    {
      title: 'Collaborators',
      value: 1,
      icon: Users,
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <h1 className="text-3xl lg:text-4xl font-bold mb-4">
          Welcome to PixelCanvas
        </h1>
        <p className="text-lg text-muted mb-6 max-w-2xl mx-auto">
          Collaborate on visual feedback, instantly. Capture, annotate, and organize your visual assets for seamless team collaboration.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="btn-primary px-6 py-3 text-base">
            <Camera className="w-5 h-5 mr-2" />
            Start Capturing
          </Button>
          <Button variant="outline" className="px-6 py-3 text-base" asChild>
            <Link to="/projects">
              <FolderOpen className="w-5 h-5 mr-2" />
              View Projects
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg bg-gray-100 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.projectId}
                  to={`/projects/${project.projectId}`}
                  className="block p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-medium mb-1">{project.projectName}</h3>
                  <p className="text-sm text-muted line-clamp-2">
                    {project.description}
                  </p>
                  <p className="text-xs text-muted mt-2">
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </p>
                </Link>
              ))}
              {projects.length === 0 && (
                <p className="text-muted text-center py-8">
                  No projects yet. Create your first project to get started!
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Captures */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Captures</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentVisuals.map((visual) => {
                const project = projects.find(p => p.projectId === visual.projectId)
                return (
                  <Link
                    key={visual.visualId}
                    to={`/editor/${visual.visualId}`}
                    className="flex items-center gap-4 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <img
                      src={visual.imageUrl}
                      alt="Visual capture"
                      className="w-16 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">
                        {project?.projectName || 'Unassigned'}
                      </p>
                      <p className="text-xs text-muted">
                        {visual.tags.join(', ')}
                      </p>
                      <p className="text-xs text-muted">
                        {new Date(visual.captureTimestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </Link>
                )
              })}
              {recentVisuals.length === 0 && (
                <p className="text-muted text-center py-8">
                  No captures yet. Start capturing visuals to see them here!
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}