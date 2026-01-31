import React, { useState, useContext } from 'react';
import { ProjectContext } from '../context/ProjectContext';
import styled from 'styled-components';

// Define all the styled components
const ModalBackdrop = styled.div`
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 100%;
  background-color: rgba(0,0,0,0.5); 
  display: flex;
  justify-content: center; 
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white; 
  padding: 2rem; 
  border-radius: 8px;
  width: 90%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
`;

const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  
  &.primary {
    background-color: #007bff;
    color: white;
  }

  &.secondary {
    background-color: #f0f0f0;
    color: #333;
  }
`;

const CreateProjectModal = ({ setShowModal }) => {
    const [name, setName] = useState('');
    const { createProject } = useContext(ProjectContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        try {
            await createProject(name);
            setShowModal(false);
        } catch (error) {
            alert('Failed to create project.');
        }
    };

    return (
        <ModalBackdrop onClick={() => setShowModal(false)}>
            <ModalContent onClick={e => e.stopPropagation()}>
                <h2>Create New Project</h2>
                <Form onSubmit={handleSubmit}>
                    <Input 
                        type="text" 
                        placeholder="Project Name" 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        required 
                    />
                    <ButtonContainer>
                        <Button type="button" className="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button type="submit" className="primary">Create</Button>
                    </ButtonContainer>
                </Form>
            </ModalContent>
        </ModalBackdrop>
    );
};

export default CreateProjectModal;