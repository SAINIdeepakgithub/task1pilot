// frontend/src/components/AddMemberModal.js
import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { ProjectContext } from '../context/ProjectContext';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
  max-width: 90vw;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Input = styled.input`
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
`;

const Button = styled.button`
  padding: 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  
  &.primary {
    background-color: #0052cc;
    color: white;
  }
  
  &.secondary {
    background-color: #f4f5f7;
    color: #172b4d;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`;

const AddMemberModal = ({ project, setShowModal }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { addMember } = useContext(ProjectContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      await addMember(project._id, email);
      setShowModal(false);
      setEmail('');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setEmail('');
  };

  return (
    <ModalOverlay onClick={handleCancel}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <h2>Add Member to {project?.name}</h2>
        <Form onSubmit={handleSubmit}>
          <div>
            <label>Email Address:</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter member's email"
              required
            />
          </div>
          <ButtonGroup>
            <Button type="button" className="secondary" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" className="primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Member'}
            </Button>
          </ButtonGroup>
        </Form>
      </ModalContent>
    </ModalOverlay>
  );
};

export default AddMemberModal;
