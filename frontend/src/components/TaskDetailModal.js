// frontend/src/components/TaskDetailModal.js
import React, { useState, useContext, useEffect } from 'react';
import { TaskContext } from '../context/TaskContext';
import styled from 'styled-components';

// --- Styled Components (You can copy these from other modals) ---
const ModalBackdrop = styled.div`
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background-color: rgba(0,0,0,0.6); display: flex;
  justify-content: center; align-items: center; z-index: 1000;
`;
const ModalContent = styled.div`
  background: white; padding: 2rem; border-radius: 8px;
  width: 90%; max-width: 500px; display: flex;
  flex-direction: column; gap: 1rem;
`;
const Form = styled.form`
  display: flex; flex-direction: column; gap: 1rem;
`;
const Input = styled.input`
  padding: 0.75rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem;
`;
const Textarea = styled.textarea`
  padding: 0.75rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem;
  min-height: 100px; resize: vertical;
`;
const Select = styled.select`
  padding: 0.75rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem;
`;
const ButtonContainer = styled.div`
  display: flex; justify-content: flex-end; gap: 1rem; margin-top: 1rem;
`;
const Button = styled.button`
  padding: 0.75rem 1.5rem; border: none; border-radius: 4px;
  cursor: pointer; font-weight: bold;
  &.primary { background-color: #007bff; color: white; }
  &.secondary { background-color: #f0f0f0; color: #333; }
`;
// --- End of Styled Components ---

const TaskDetailModal = ({ task, setShowModal }) => {
    const { updateTask, deleteTask } = useContext(TaskContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ ...task });

    useEffect(() => {
        setFormData({ ...task });
    }, [task]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateTask(task._id, formData);
        setIsEditing(false);
    };
    
    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            await deleteTask(task._id);
            setShowModal(false);
        }
    };

    return (
        <ModalBackdrop onClick={() => setShowModal(false)}>
            <ModalContent onClick={e => e.stopPropagation()}>
                {isEditing ? (
                    <Form onSubmit={handleSubmit}>
                        <h2>Edit Task</h2>
                        <Input type="text" name="title" value={formData.title} onChange={handleChange} />
                        <Textarea name="description" placeholder="Add a description..." value={formData.description} onChange={handleChange} />
                        <Select name="priority" value={formData.priority} onChange={handleChange}>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </Select>
                        <Input type="date" name="deadline" value={formData.deadline ? new Date(formData.deadline).toISOString().split('T')[0] : ''} onChange={handleChange} />
                        <ButtonContainer>
                            <Button type="button" className="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
                            <Button type="submit" className="primary">Save</Button>
                        </ButtonContainer>
                    </Form>
                ) : (
                    <div>
                        <h2>{task.title}</h2>
                        <p>{task.description || <i>No description provided.</i>}</p>
                        <p><strong>Priority:</strong> {task.priority}</p>
                        {task.deadline && <p><strong>Due:</strong> {new Date(task.deadline).toLocaleDateString()}</p>}
                        <ButtonContainer>
                            <Button type="button" className="secondary" onClick={handleDelete}>Delete</Button>
                            <Button type="button" className="primary" onClick={() => setIsEditing(true)}>Edit</Button>
                        </ButtonContainer>
                    </div>
                )}
            </ModalContent>
        </ModalBackdrop>
    );
};

export default TaskDetailModal;
