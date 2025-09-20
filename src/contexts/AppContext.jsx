import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

// Mock data
const initialData = {
  user: {
    userId: 'user_1',
    email: 'demo@pixelcanvas.com',
    name: 'Demo User',
    subscriptionTier: 'Pro',
    createdAt: '2024-01-01'
  },
  projects: [
    {
      projectId: 'proj_1',
      projectName: 'Website Redesign',
      description: 'Feedback collection for the new homepage design',
      ownerId: 'user_1',
      createdAt: '2024-01-15'
    },
    {
      projectId: 'proj_2',
      projectName: 'Mobile App UI',
      description: 'User interface improvements for mobile app',
      ownerId: 'user_1',
      createdAt: '2024-01-20'
    }
  ],
  visuals: [
    {
      visualId: 'vis_1',
      projectId: 'proj_1',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600',
      videoUrl: null,
      captureType: 'screenshot',
      captureTimestamp: '2024-01-15T10:30:00Z',
      userId: 'user_1',
      tags: ['homepage', 'header', 'navigation']
    },
    {
      visualId: 'vis_2',
      projectId: 'proj_1',
      imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600',
      videoUrl: null,
      captureType: 'screenshot',
      captureTimestamp: '2024-01-16T14:20:00Z',
      userId: 'user_1',
      tags: ['footer', 'contact', 'links']
    },
    {
      visualId: 'vis_3',
      projectId: 'proj_2',
      imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600',
      videoUrl: null,
      captureType: 'screenshot',
      captureTimestamp: '2024-01-20T09:15:00Z',
      userId: 'user_1',
      tags: ['mobile', 'dashboard', 'charts']
    }
  ],
  annotations: [
    {
      annotationId: 'ann_1',
      visualId: 'vis_1',
      userId: 'user_1',
      type: 'comment',
      content: 'The navigation menu needs better contrast',
      position: { x: 100, y: 50 },
      createdAt: '2024-01-15T11:00:00Z'
    },
    {
      annotationId: 'ann_2',
      visualId: 'vis_1',
      userId: 'user_1',
      type: 'highlight',
      content: 'CTA button should be more prominent',
      position: { x: 300, y: 200 },
      createdAt: '2024-01-15T11:30:00Z'
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload]
      }
    
    case 'ADD_VISUAL':
      return {
        ...state,
        visuals: [...state.visuals, action.payload]
      }
    
    case 'ADD_ANNOTATION':
      return {
        ...state,
        annotations: [...state.annotations, action.payload]
      }
    
    case 'UPDATE_VISUAL':
      return {
        ...state,
        visuals: state.visuals.map(visual =>
          visual.visualId === action.payload.visualId
            ? { ...visual, ...action.payload }
            : visual
        )
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialData)

  const addProject = (project) => {
    const newProject = {
      ...project,
      projectId: `proj_${Date.now()}`,
      ownerId: state.user.userId,
      createdAt: new Date().toISOString()
    }
    dispatch({ type: 'ADD_PROJECT', payload: newProject })
  }

  const addVisual = (visual) => {
    const newVisual = {
      ...visual,
      visualId: `vis_${Date.now()}`,
      userId: state.user.userId,
      captureTimestamp: new Date().toISOString()
    }
    dispatch({ type: 'ADD_VISUAL', payload: newVisual })
  }

  const addAnnotation = (annotation) => {
    const newAnnotation = {
      ...annotation,
      annotationId: `ann_${Date.now()}`,
      userId: state.user.userId,
      createdAt: new Date().toISOString()
    }
    dispatch({ type: 'ADD_ANNOTATION', payload: newAnnotation })
  }

  const updateVisual = (visualId, updates) => {
    dispatch({ 
      type: 'UPDATE_VISUAL', 
      payload: { visualId, ...updates }
    })
  }

  const getProjectVisuals = (projectId) => {
    return state.visuals.filter(visual => visual.projectId === projectId)
  }

  const getVisualAnnotations = (visualId) => {
    return state.annotations.filter(annotation => annotation.visualId === visualId)
  }

  const value = {
    ...state,
    addProject,
    addVisual,
    addAnnotation,
    updateVisual,
    getProjectVisuals,
    getVisualAnnotations
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}