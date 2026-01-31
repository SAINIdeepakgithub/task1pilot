// frontend/src/components/TaskCard.js
import React, { useContext } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import styled, { keyframes } from 'styled-components';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #e53e3e;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  font-size: 14px;
  opacity: 0;
  transition: opacity 0.2s ease;
  
  &:hover {
    background: rgba(229, 62, 62, 0.1);
  }
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transform: ${props => props.isDragging ? 'rotate(3deg) scale(1.05)' : 'none'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  animation: ${fadeIn} 0.3s ease-out;
  position: relative;
  
  &:hover {
    background: rgba(255, 255, 255, 1);
    transform: ${props => props.isDragging ? 'rotate(3deg) scale(1.05)' : 'translateY(-2px)'};
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    
    ${DeleteButton} {
      opacity: 1;
    }
  }

  &:active {
    transform: ${props => props.isDragging ? 'rotate(3deg) scale(1.05)' : 'translateY(0)'};
  }
`;

const TaskTitle = styled.h4`
  color: #2d3748;
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px 0;
  line-height: 1.4;
`;

const TaskPriority = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  ${props => {
    switch (props.priority) {
      case 'High':
        return `
          background: linear-gradient(135deg, #fed7d7, #feb2b2);
          color: #c53030;
        `;
      case 'Medium':
        return `
          background: linear-gradient(135deg, #fef5e7, #fbd38d);
          color: #d69e2e;
        `;
      case 'Low':
        return `
          background: linear-gradient(135deg, #c6f6d5, #9ae6b4);
          color: #22543d;
        `;
      default:
        return `
          background: linear-gradient(135deg, #e2e8f0, #cbd5e0);
          color: #4a5568;
        `;
    }
  }}
`;

const TaskDescription = styled.p`
  color: #718096;
  font-size: 14px;
  margin: 8px 0 0 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TaskMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
`;

const TaskDate = styled.span`
  color: #a0aec0;
  font-size: 12px;
  font-weight: 500;
`;

const TaskStatus = styled.span`
  color: #667eea;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export function TaskCard({ task, onClick }) {
  const { user } = useContext(AuthContext);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // We separate the drag listener from the click listener
  // so that dragging doesn't trigger a click.
  const handleCardClick = (e) => {
    // Stop the drag listener from firing on click
    e.stopPropagation();
    onClick();
  };

  const handleDeleteTask = async (e) => {
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`/tasks/${task._id}`);
        window.location.reload();
      } catch (error) {
        console.error('Failed to delete task:', error);
        alert('Failed to delete task. You may not have permission.');
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
    });
  };

  return (
    <div onClick={handleCardClick}> 
        <Card
            ref={setNodeRef}
            style={style}
            isDragging={isDragging}
            {...attributes}
            {...listeners}
        >
            <TaskTitle>{task.title}</TaskTitle>
            
            {task.description && (
              <TaskDescription>{task.description}</TaskDescription>
            )}
            
            <TaskPriority priority={task.priority}>
              {task.priority}
            </TaskPriority>
            
            <TaskMeta>
              <TaskDate>
                {task.deadline ? formatDate(task.deadline) : 'No deadline'}
              </TaskDate>
              <TaskStatus>
                {task.status}
              </TaskStatus>
            </TaskMeta>
            
            {(user.role === 'admin' || task.user === user._id) && (
              <DeleteButton onClick={handleDeleteTask} title="Delete Task">
                🗑️
              </DeleteButton>
            )}
        </Card>
    </div>
  );
}
