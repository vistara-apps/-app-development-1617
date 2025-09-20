import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const AppContext = createContext();

const initialState = {
  user: null,
  projects: [],
  visuals: [],
  annotations: [],
  currentProject: null,
  currentVisual: null,
  isLoading: false,
  error: null,
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'LOGOUT':
      return { ...initialState };
    
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    
    case 'ADD_PROJECT':
      return { 
        ...state, 
        projects: [...state.projects, action.payload] 
      };
    
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload };
    
    case 'SET_VISUALS':
      return { ...state, visuals: action.payload };
    
    case 'ADD_VISUAL':
      return { 
        ...state, 
        visuals: [...state.visuals, action.payload] 
      };
    
    case 'SET_CURRENT_VISUAL':
      return { ...state, currentVisual: action.payload };
    
    case 'SET_ANNOTATIONS':
      return { ...state, annotations: action.payload };
    
    case 'ADD_ANNOTATION':
      return { 
        ...state, 
        annotations: [...state.annotations, action.payload] 
      };
    
    case 'UPDATE_ANNOTATION':
      return {
        ...state,
        annotations: state.annotations.map(annotation =>
          annotation.annotationId === action.payload.annotationId
            ? action.payload
            : annotation
        )
      };
    
    case 'DELETE_ANNOTATION':
      return {
        ...state,
        annotations: state.annotations.filter(
          annotation => annotation.annotationId !== action.payload
        )
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('pixelcanvas_user');
    const savedProjects = localStorage.getItem('pixelcanvas_projects');
    const savedVisuals = localStorage.getItem('pixelcanvas_visuals');
    const savedAnnotations = localStorage.getItem('pixelcanvas_annotations');

    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) });
    }
    if (savedProjects) {
      dispatch({ type: 'SET_PROJECTS', payload: JSON.parse(savedProjects) });
    }
    if (savedVisuals) {
      dispatch({ type: 'SET_VISUALS', payload: JSON.parse(savedVisuals) });
    }
    if (savedAnnotations) {
      dispatch({ type: 'SET_ANNOTATIONS', payload: JSON.parse(savedAnnotations) });
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('pixelcanvas_user', JSON.stringify(state.user));
    }
  }, [state.user]);

  useEffect(() => {
    localStorage.setItem('pixelcanvas_projects', JSON.stringify(state.projects));
  }, [state.projects]);

  useEffect(() => {
    localStorage.setItem('pixelcanvas_visuals', JSON.stringify(state.visuals));
  }, [state.visuals]);

  useEffect(() => {
    localStorage.setItem('pixelcanvas_annotations', JSON.stringify(state.annotations));
  }, [state.annotations]);

  const actions = {
    // Auth actions
    login: (userData) => {
      const user = {
        userId: uuidv4(),
        ...userData,
        subscriptionTier: 'free',
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'SET_USER', payload: user });
      return user;
    },

    logout: () => {
      localStorage.clear();
      dispatch({ type: 'LOGOUT' });
    },

    // Project actions
    createProject: (projectData) => {
      const project = {
        projectId: uuidv4(),
        ...projectData,
        ownerId: state.user?.userId,
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_PROJECT', payload: project });
      return project;
    },

    setCurrentProject: (project) => {
      dispatch({ type: 'SET_CURRENT_PROJECT', payload: project });
    },

    // Visual actions
    addVisual: (visualData) => {
      const visual = {
        visualId: uuidv4(),
        ...visualData,
        userId: state.user?.userId,
        captureTimestamp: new Date().toISOString(),
        tags: visualData.tags || [],
      };
      dispatch({ type: 'ADD_VISUAL', payload: visual });
      return visual;
    },

    setCurrentVisual: (visual) => {
      dispatch({ type: 'SET_CURRENT_VISUAL', payload: visual });
    },

    // Annotation actions
    addAnnotation: (annotationData) => {
      const annotation = {
        annotationId: uuidv4(),
        ...annotationData,
        userId: state.user?.userId,
        createdAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_ANNOTATION', payload: annotation });
      return annotation;
    },

    updateAnnotation: (annotation) => {
      dispatch({ type: 'UPDATE_ANNOTATION', payload: annotation });
    },

    deleteAnnotation: (annotationId) => {
      dispatch({ type: 'DELETE_ANNOTATION', payload: annotationId });
    },

    // Utility actions
    setLoading: (loading) => {
      dispatch({ type: 'SET_LOADING', payload: loading });
    },

    setError: (error) => {
      dispatch({ type: 'SET_ERROR', payload: error });
    },
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}