// frontend/src/pages/DashboardPage.js
import React, { useContext, useState, useEffect, useMemo } from 'react';
import { TaskContext } from '../context/TaskContext';
import { AuthContext } from '../context/AuthContext';
import { ProjectContext } from '../context/ProjectContext';
import { DndContext, closestCorners } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import styled, { keyframes } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import CreateTaskModal from '../components/CreateTaskModal';
import CreateProjectModal from '../components/CreateProjectModal';
import AddMemberModal from '../components/AddMemberModal';
import TaskDetailModal from '../components/TaskDetailModal'; // <-- Import new modal
import { TaskCard } from '../components/TaskCard';
import FilterBar from '../components/FilterBar';


// Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideIn = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
`;

const gradientShift = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// --- Styled Components ---
const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-size: 200% 200%;
  animation: ${gradientShift} 20s ease infinite;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.05"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    pointer-events: none;
  }
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 30px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  height: 80px;
  flex-shrink: 0;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  animation: ${fadeIn} 0.8s ease-out;
`;

const HeaderTitle = styled.h1`
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 15px;
`;

const Button = styled.button`
  padding: 12px 20px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &.primary { 
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
    }
  }
  
  &.secondary { 
    background: rgba(255, 255, 255, 0.9);
    color: #2d3748;
    border: 1px solid rgba(255, 255, 255, 0.3);
    
    &:hover {
      background: rgba(255, 255, 255, 1);
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }
`;

const PageContainer = styled.div`
  display: flex;
  height: calc(100vh - 100px);
  animation: ${fadeIn} 1s ease-out 0.2s both;
`;

const Sidebar = styled.div`
  width: 300px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  padding: 30px;
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex-shrink: 0;
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
  animation: ${slideIn} 0.8s ease-out 0.4s both;
`;

const SidebarTitle = styled.h3`
  color: #2d3748;
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 20px 0;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ProjectButton = styled.button`
  width: 100%;
  padding: 15px 20px;
  background: ${props => props.isActive ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'rgba(255, 255, 255, 0.8)'};
  border: none;
  border-radius: 12px;
  text-align: left;
  cursor: pointer;
  font-weight: 600;
  color: ${props => props.isActive ? 'white' : '#2d3748'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${props => props.isActive ? '0 4px 15px rgba(102, 126, 234, 0.3)' : '0 2px 8px rgba(0, 0, 0, 0.05)'};
  
  &:hover { 
    background: ${props => props.isActive ? 'linear-gradient(135deg, #667eea, #764ba2)' : 'rgba(102, 126, 234, 0.1)'};
    transform: translateY(-2px);
    box-shadow: ${props => props.isActive ? '0 8px 25px rgba(102, 126, 234, 0.4)' : '0 4px 15px rgba(0, 0, 0, 0.1)'};
  }
`;

const AddMemberButton = styled.button`
  background: none;
  border: none;
  color: #718096;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 16px;
  
  &:hover { 
    color: #667eea;
    background: rgba(102, 126, 234, 0.1);
    transform: scale(1.1);
  }
`;

const MainContent = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow-x: auto;
  padding: 20px;
`;

const BoardContainer = styled.div`
  display: flex;
  justify-content: space-around;
  gap: 30px;
  flex-grow: 1;
  animation: ${fadeIn} 1s ease-out 0.6s both;
`;

const Column = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  width: 320px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &.drag-over {
    background: rgba(102, 126, 234, 0.1);
    border: 2px dashed #667eea;
    transform: scale(1.02);
    box-shadow: 0 12px 40px rgba(102, 126, 234, 0.2);
  }
`;

const ColumnTitle = styled.h2`
  padding: 0 10px 20px 10px;
  font-size: 18px;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ColumnCount = styled.span`
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  min-width: 24px;
  text-align: center;
`;

const TaskList = styled.div`
  padding: 10px;
  flex-grow: 1;
  min-height: 200px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.5);
`;

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: #718096;
  font-size: 16px;
  font-weight: 500;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #a0aec0;
  text-align: center;
  
  svg {
    width: 48px;
    height: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }
`;

// Droppable Column Component
const DroppableColumn = ({ columnId, children, isDragOver }) => {
  const { setNodeRef } = useDroppable({
    id: columnId,
  });

  return (
    <Column ref={setNodeRef} className={isDragOver ? 'drag-over' : ''}>
      {children}
    </Column>
  );
};

const DashboardPage = () => {
  const { tasks, loading: tasksLoading, updateTask, fetchTasks } = useContext(TaskContext);
  const { projects, loading: projectsLoading } = useContext(ProjectContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [showCreateProject, setShowCreateProject] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [projectToUpdate, setProjectToUpdate] = useState(null);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [filters, setFilters] = useState({});
  const [dragOverColumn, setDragOverColumn] = useState(null);

  // --- State for the new Task Detail Modal ---
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);





  useEffect(() => {
    const finalFilters = { ...filters };
    if (selectedProjectId) {
      finalFilters.project = selectedProjectId;
    }
    fetchTasks(finalFilters);
  }, [selectedProjectId, filters, fetchTasks]);

  const columns = useMemo(() => {
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    const columnsData = {
      'To Do': safeTasks.filter(t => t && t.status === 'To Do'),
      'In Progress': safeTasks.filter(t => t && t.status === 'In Progress'),
      'Done': safeTasks.filter(t => t && t.status === 'Done'),
    };
    return columnsData;
  }, [tasks]);

  const getTaskPos = (id) => {
    for (const [columnId, columnTasks] of Object.entries(columns)) {
      const safeColumnTasks = Array.isArray(columnTasks) ? columnTasks : [];
      const taskIndex = safeColumnTasks.findIndex(task => task && task._id === id);
      if (taskIndex !== -1) return { columnId, index: taskIndex };
    }
    return null;
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!active || !over) {
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    // Don't do anything if dropping on the same item
    if (activeId === overId) {
      return;
    }

    // Find the source column (where the task is currently)
    const sourceColumn = getTaskPos(activeId);
    if (!sourceColumn) {
      return;
    }

    // Find the target column
    let targetColumnId = null;

    // Check if we're dropping on a task (then use that task's column)
    const targetTaskPos = getTaskPos(overId);
    if (targetTaskPos) {
      targetColumnId = targetTaskPos.columnId;
    } else {
      // If we're dropping on a column (not a task), check if overId is a column name
      if (Object.keys(columns).includes(overId)) {
        targetColumnId = overId;
      }
    }

    // If we couldn't determine the target column, don't do anything
    if (!targetColumnId) {
      return;
    }

    // Don't update if the task is already in the target column
    if (sourceColumn.columnId === targetColumnId) {
      return;
    }

    // Update the task status
    try {
      await updateTask(activeId, { status: targetColumnId });
    } catch (error) {
      console.error('Failed to update task status:', error);
    }

    // Clear drag over state
    setDragOverColumn(null);
  };

  const handleDragOver = (event) => {
    const { over } = event;
    if (over && Object.keys(columns).includes(over.id)) {
      setDragOverColumn(over.id);
    }
  };

  const handleDragStart = () => {
    // Clear any existing drag over state
    setDragOverColumn(null);
  };

  const handleAddMemberClick = (project) => {
    setProjectToUpdate(project);
    setShowAddMember(true);
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      try {
        await axios.delete(`/projects/${projectId}`);
        // Refresh projects after deletion
        window.location.reload();
      } catch (error) {
        console.error('Failed to delete project:', error);
        alert('Failed to delete project. You may not have permission.');
      }
    }
  };

  // --- Handler to open the detail modal ---
  const handleCardClick = (task) => {
    setSelectedTask(task);
    setShowDetailModal(true);
  };

  // --- Handler for logout ---
  const handleLogout = () => {
    logout();
    navigate('/auth?message=You%20have%20been%20logged%20out%20successfully');
  };

  if ((tasksLoading || projectsLoading) && !tasks.length && !projects.length) {
    return (
      <LoadingContainer>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>⏳</div>
          Loading your workspace...
        </div>
      </LoadingContainer>
    );
  }

  if (!user) {
    return (
      <LoadingContainer>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>👤</div>
          Loading user...
        </div>
      </LoadingContainer>
    );
  }

  return (
    <PageWrapper>
      <Header>
        <HeaderTitle>
          Welcome, {user.name}! 👋
          <span style={{ fontSize: '14px', marginLeft: '10px', opacity: 0.7 }}>
            ({user.role})
          </span>
        </HeaderTitle>
        <HeaderActions>

          <Button className="secondary" onClick={handleLogout}>Logout</Button>
          {user.role !== 'viewer' && (
            <Button className="primary" onClick={() => setShowCreateTask(true)}>+ Add New Task</Button>
          )}
        </HeaderActions>
      </Header>

      <FilterBar filters={filters} setFilters={setFilters} />

      {/* --- Welcome Banner removed --- */}

      {/* --- Render all the modals --- */}
      {showCreateTask && <CreateTaskModal setShowModal={setShowCreateTask} />}
      {showCreateProject && <CreateProjectModal setShowModal={setShowCreateProject} />}
      {showAddMember && <AddMemberModal project={projectToUpdate} setShowModal={setShowAddMember} />}
      {showDetailModal && <TaskDetailModal task={selectedTask} setShowModal={setShowDetailModal} />}





      <PageContainer>
        <Sidebar>
          <SidebarTitle>Projects</SidebarTitle>
          <ProjectButton isActive={!selectedProjectId} onClick={() => setSelectedProjectId(null)}>
            📋 All Tasks
          </ProjectButton>
          {Array.isArray(projects) && projects.filter(p => p && p._id).map(p => (
            <div key={p._id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ProjectButton isActive={selectedProjectId === p._id} onClick={() => setSelectedProjectId(p._id)}>
                📁 {p.name}
              </ProjectButton>
              {p.owner === user._id && (
                <AddMemberButton onClick={() => handleAddMemberClick(p)} title="Add Member">
                  👤
                </AddMemberButton>
              )}
              {(user.role === 'admin' || p.owner === user._id) && (
                <AddMemberButton
                  onClick={() => handleDeleteProject(p._id)}
                  title="Delete Project"
                  style={{ color: '#e53e3e' }}
                >
                  🗑️
                </AddMemberButton>
              )}
            </div>
          ))}
          {user.role !== 'viewer' && (
            <Button className="primary" onClick={() => setShowCreateProject(true)} style={{ marginTop: '20px' }}>
              + New Project
            </Button>
          )}
        </Sidebar>
        <MainContent>
          <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners} onDragOver={handleDragOver} onDragStart={handleDragStart}>
            <BoardContainer>
              {Object.entries(columns).map(([columnId, columnTasks]) => {
                const safeColumnTasks = Array.isArray(columnTasks) ? columnTasks : [];
                const taskIds = safeColumnTasks.filter(t => t && t._id).map(t => t._id);

                return (
                  <DroppableColumn key={columnId} columnId={columnId} isDragOver={dragOverColumn === columnId}>
                    <ColumnTitle>
                      {columnId}
                      <ColumnCount>{taskIds.length}</ColumnCount>
                    </ColumnTitle>
                    <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
                      <TaskList>
                        {safeColumnTasks.length > 0 ? (
                          safeColumnTasks.map(task => (
                            task && task._id ?
                              <TaskCard
                                key={task._id}
                                task={task}
                                onClick={() => handleCardClick(task)}
                              />
                              : null
                          ))
                        ) : (
                          <EmptyState>
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                            </svg>
                            No tasks yet
                          </EmptyState>
                        )}
                      </TaskList>
                    </SortableContext>
                  </DroppableColumn>
                );
              })}
            </BoardContainer>
          </DndContext>
        </MainContent>
      </PageContainer>
    </PageWrapper>
  );
};

export default DashboardPage;
