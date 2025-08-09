const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const userRoles = [
  {
    id: "1",
    name: "Superadmin",
    type: "DEFAULT",
    dateCreated: "2023-01-01",
    status: "Active",
    roleUsers: {
      count: 7,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "2",
    name: "Merchantadmin", 
    type: "DEFAULT",
    dateCreated: "2023-02-01",
    status: "Active",
    roleUsers: {
      count: 6,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "3",
    name: "supportadmin",
    type: "DEFAULT", 
    dateCreated: "2023-02-01",
    status: "Active",
    roleUsers: {
      count: 5,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "4",
    name: "sales personnel",
    type: "CUSTOM",
    dateCreated: "2023-03-01", 
    status: "Active",
    roleUsers: {
      count: 3,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "5",
    name: "Deputy sales personnel",
    type: "CUSTOM",
    dateCreated: "2023-04-01",
    status: "Inactive", 
    roleUsers: {
      count: 4,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "6",
    name: "Developeradmin",
    type: "SYSTEM-CUSTOM",
    dateCreated: "2023-05-01",
    status: "Active",
    roleUsers: {
      count: 6,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
      ]
    }
  },
  {
    id: "7",
    name: "Developer-basic",
    type: "SYSTEM-CUSTOM",
    dateCreated: "2023-06-01",
    status: "Active",
    roleUsers: {
      count: 3,
      avatars: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1494790108755-2616b612a4ba?w=32&h=32&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
      ]
    }
  }
];

const activeRoles = [
  {
    id: "superadmin",
    name: "Superadmin",
    description: "Last active 06/2023",
    lastActive: "06/2023",
    isSelected: true,
    isPrimary: true,
    variant: "primary"
  },
  {
    id: "developeradmin", 
    name: "Developeradmin",
    description: "Last active 01/2023",
    lastActive: "01/2023",
    isSelected: false,
    isPrimary: false,
    variant: "secondary"
  },
  {
    id: "supportadmin",
    name: "Supportadmin", 
    description: "Last active 10/2022",
    lastActive: "10/2022",
    isSelected: false,
    isPrimary: false,
    variant: "secondary"
  }
];

// Routes

// Get all user roles
app.get('/api/user-roles', (req, res) => {
  try {
    const { sortBy = 'name', sortOrder = 'asc', status, type } = req.query;
    
    let filteredRoles = [...userRoles];
    
    // Filter by status
    if (status) {
      filteredRoles = filteredRoles.filter(role => 
        role.status.toLowerCase() === status.toLowerCase()
      );
    }
    
    // Filter by type
    if (type) {
      filteredRoles = filteredRoles.filter(role => 
        role.type.toLowerCase() === type.toLowerCase()
      );
    }
    
    // Sort
    filteredRoles.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      
      if (sortBy === 'dateCreated') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'desc') {
        return aValue < bValue ? 1 : -1;
      }
      return aValue > bValue ? 1 : -1;
    });
    
    res.json({
      success: true,
      data: filteredRoles,
      total: filteredRoles.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user roles'
    });
  }
});

// Get active roles
app.get('/api/active-roles', (req, res) => {
  try {
    res.json({
      success: true,
      data: activeRoles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch active roles'
    });
  }
});

// Get user role by ID
app.get('/api/user-roles/:id', (req, res) => {
  try {
    const { id } = req.params;
    const role = userRoles.find(role => role.id === id);
    
    if (!role) {
      return res.status(404).json({
        success: false,
        error: 'User role not found'
      });
    }
    
    res.json({
      success: true,
      data: role
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch user role'
    });
  }
});

// Create new user role
app.post('/api/user-roles', (req, res) => {
  try {
    const { name, type = 'CUSTOM' } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: 'Name is required'
      });
    }
    
    const newRole = {
      id: (userRoles.length + 1).toString(),
      name,
      type,
      dateCreated: new Date().toISOString().split('T')[0],
      status: 'Active',
      roleUsers: {
        count: 0,
        avatars: []
      }
    };
    
    userRoles.push(newRole);
    
    res.status(201).json({
      success: true,
      data: newRole
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create user role'
    });
  }
});

// Update user role
app.put('/api/user-roles/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const roleIndex = userRoles.findIndex(role => role.id === id);
    
    if (roleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'User role not found'
      });
    }
    
    userRoles[roleIndex] = { ...userRoles[roleIndex], ...updates };
    
    res.json({
      success: true,
      data: userRoles[roleIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update user role'
    });
  }
});

// Delete user role
app.delete('/api/user-roles/:id', (req, res) => {
  try {
    const { id } = req.params;
    const roleIndex = userRoles.findIndex(role => role.id === id);
    
    if (roleIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'User role not found'
      });
    }
    
    const deletedRole = userRoles.splice(roleIndex, 1)[0];
    
    res.json({
      success: true,
      data: deletedRole
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete user role'
    });
  }
});

// Update active roles
app.put('/api/active-roles', (req, res) => {
  try {
    const { roles } = req.body;
    
    if (!Array.isArray(roles)) {
      return res.status(400).json({
        success: false,
        error: 'Roles must be an array'
      });
    }
    
    // Update the active roles
    roles.forEach(updatedRole => {
      const index = activeRoles.findIndex(role => role.id === updatedRole.id);
      if (index !== -1) {
        activeRoles[index] = { ...activeRoles[index], ...updatedRole };
      }
    });
    
    res.json({
      success: true,
      data: activeRoles
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update active roles'
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'User Roles API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Something went wrong!'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`User Roles API server running on port ${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET    /api/health`);
  console.log(`  GET    /api/user-roles`);
  console.log(`  GET    /api/user-roles/:id`);
  console.log(`  POST   /api/user-roles`);
  console.log(`  PUT    /api/user-roles/:id`);
  console.log(`  DELETE /api/user-roles/:id`);
  console.log(`  GET    /api/active-roles`);
  console.log(`  PUT    /api/active-roles`);
});

module.exports = app;
