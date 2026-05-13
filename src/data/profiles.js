import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAppTheme } from '../context/ThemeContext';

const PROFILES_DUMMY = [
  {
    id: 1, name: 'Priya Sharma', age: 26, profession: 'Software Engineer', location: 'Bangalore', religion: 'Hindu', caste: 'Brahmin', education: 'B.Tech',
    image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2, name: 'Anjali Desai', age: 28, profession: 'Marketing Director', location: 'Mumbai', religion: 'Hindu', caste: 'Patel', education: 'MBA',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3, name: 'Kavita Patel', age: 25, profession: 'Architect', location: 'Delhi', religion: 'Hindu', caste: 'Patel', education: 'B.Arch',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 4, name: 'Sneha Reddy', age: 27, profession: 'Data Scientist', location: 'Hyderabad', religion: 'Hindu', caste: 'Reddy', education: 'M.S.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 5, name: 'Lakshmi Nair', age: 24, profession: 'Doctor', location: 'Chennai', religion: 'Hindu', caste: 'Nair', education: 'MBBS',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 6, name: 'Meera Krishnan', age: 29, profession: 'Lawyer', location: 'Pune', religion: 'Hindu', caste: 'Iyer', education: 'LLM',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600',
  },
];

export { PROFILES_DUMMY };
