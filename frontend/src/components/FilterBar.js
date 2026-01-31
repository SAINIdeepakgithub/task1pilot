// frontend/src/components/FilterBar.js
import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const FilterContainer = styled.div`
  padding: 20px 30px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  animation: ${fadeIn} 0.6s ease-out 0.8s both;
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const FilterLabel = styled.label`
  font-weight: 600;
  color: #2d3748;
  font-size: 14px;
`;

const FilterSelect = styled.select`
  padding: 8px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  color: #2d3748;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: #cbd5e0;
  }
`;

const FilterTitle = styled.strong`
  color: #2d3748;
  font-size: 16px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FilterBar = ({ filters, setFilters }) => {
  const handlePriorityChange = (e) => {
    const { value } = e.target;
    setFilters(prev => ({ ...prev, priority: value || undefined }));
  };

  return (
    <FilterContainer>
      <FilterTitle>Filter by:</FilterTitle>
      <FilterGroup>
        <FilterLabel>Priority</FilterLabel>
        <FilterSelect onChange={handlePriorityChange} value={filters.priority || ''}>
          <option value="">All Priorities</option>
          <option value="High">🔥 High</option>
          <option value="Medium">⚡ Medium</option>
          <option value="Low">🌱 Low</option>
        </FilterSelect>
      </FilterGroup>
    </FilterContainer>
  );
};

export default FilterBar;