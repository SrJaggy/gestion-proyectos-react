import React, { useState, useEffect } from "react";

// Iconos SVG simples
const Plus = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const CheckCircle = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 12l2 2 4-4"></path>
    <circle cx="12" cy="12" r="10"></circle>
  </svg>
);

const Clock = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12,6 12,12 16,14"></polyline>
  </svg>
);

const ArrowRight = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12,5 19,12 12,19"></polyline>
  </svg>
);

const User = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const FileText = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14,2 14,8 20,8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
    <polyline points="10,9 9,9 8,9"></polyline>
  </svg>
);

const Palette = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="13.5" cy="6.5" r=".5"></circle>
    <circle cx="17.5" cy="10.5" r=".5"></circle>
    <circle cx="8.5" cy="7.5" r=".5"></circle>
    <circle cx="6.5" cy="12.5" r=".5"></circle>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
  </svg>
);

const Code = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16,18 22,12 16,6"></polyline>
    <polyline points="8,6 2,12 8,18"></polyline>
  </svg>
);

const BarChart3 = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="20" x2="12" y2="10"></line>
    <line x1="18" y1="20" x2="18" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="16"></line>
  </svg>
);

const Filter = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
  </svg>
);

const Bell = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const History = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v5h5"></path>
    <path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"></path>
    <path d="M12 7v5l4 2"></path>
  </svg>
);

const Calendar = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const TrendingUp = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const TeamManagementPlatform = () => {
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [teamMembers, setTeamMembers] = useState({
    copy: ["Ana García", "Carlos López", "María Rodríguez"],
    design: ["Pedro Martín", "Laura Silva", "Diego Torres"],
    implementation: ["Juan Pérez", "Sofia Morales", "Roberto Kim"],
  });
  const [filters, setFilters] = useState({
    complexity: "",
    assignee: "",
    status: "",
  });

  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    complexity: "medium",
    roles: {
      copy: false,
      design: false,
      implementation: false,
    },
    assignees: {
      copy: "",
      design: "",
      implementation: "",
    },
  });

  const [newMember, setNewMember] = useState({
    name: "",
    roles: {
      copy: false,
      design: false,
      implementation: false,
    },
  });

  const tabs = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: BarChart3,
      color: "bg-indigo-500",
    },
    { id: "copy", name: "Copy", icon: FileText, color: "bg-blue-500" },
    { id: "design", name: "Diseño", icon: Palette, color: "bg-purple-500" },
    {
      id: "implementation",
      name: "Implementación",
      icon: Code,
      color: "bg-green-500",
    },
  ];

  useEffect(() => {
    const savedProjects = localStorage.getItem("teamProjects");
    const savedNotifications = localStorage.getItem("teamNotifications");
    const savedTeamMembers = localStorage.getItem("teamMembers");

    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (e) {
        console.error("Error loading projects:", e);
      }
    }
    if (savedNotifications) {
      try {
        setNotifications(JSON.parse(savedNotifications));
      } catch (e) {
        console.error("Error loading notifications:", e);
      }
    }
    if (savedTeamMembers) {
      try {
        setTeamMembers(JSON.parse(savedTeamMembers));
      } catch (e) {
        console.error("Error loading team members:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem("teamProjects", JSON.stringify(projects));
    }
  }, [projects]);

  useEffect(() => {
    if (notifications.length > 0) {
      localStorage.setItem("teamNotifications", JSON.stringify(notifications));
    }
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("teamMembers", JSON.stringify(teamMembers));
  }, [teamMembers]);

  const addTeamMember = () => {
    if (!newMember.name.trim()) return;

    const selectedRoles = Object.keys(newMember.roles).filter(role => newMember.roles[role]);
    if (selectedRoles.length === 0) return;

    // Agregar el miembro a cada rol seleccionado
    const updatedTeamMembers = { ...teamMembers };
    selectedRoles.forEach(role => {
      if (!updatedTeamMembers[role].includes(newMember.name)) {
        updatedTeamMembers[role].push(newMember.name);
      }
    });

    setTeamMembers(updatedTeamMembers);
    addNotification(`${newMember.name} agregado al equipo`, 'success');

    // Resetear formulario
    setNewMember({
      name: "",
      roles: {
        copy: false,
        design: false,
        implementation: false,
      },
    });
    setShowTeamModal(false);
  };

  const addNotification = (message, type = "info") => {

  const removeMemberFromRole = (memberName, role) => {
    const updatedMembers = {
      ...teamMembers,
      [role]: teamMembers[role].filter(member => member !== memberName)
    };
    setTeamMembers(updatedMembers);
    addNotification(`${memberName} removido de ${role}`, 'info');
  };
    const newNotification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toLocaleString(),
      read: false,
    };
    setNotifications((prev) => [newNotification, ...prev.slice(0, 9)]);
  };

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getProjectStatus = (project) => {
    if (project.completed) return "Completado";

    // Estados específicos por etapa
    if (project.currentStage === "copy") {
      return "En Copy";
    }

    if (project.currentStage === "design") {
      const designStatus = project.designStatus || "not-started";
      switch (designStatus) {
        case "not-started":
          return "Diseño - Sin iniciar";
        case "in-progress":
          return "Diseño - En curso";
        case "in-review":
          return "Diseño - En revisión QA";
        default:
          return "En Diseño";
      }
    }

    if (project.currentStage === "implementation") {
      const implStatus = project.implementationStatus || "not-started";
      switch (implStatus) {
        case "not-started":
          return "Implementación - Sin iniciar";
        case "in-progress":
          return "Implementación - En curso";
        case "in-review":
          return "Implementación - En revisión QA";
        default:
          return "En Implementación";
      }
    }

    return "Pendiente";
  };

  const getNextStage = (project) => {
    if (project.currentStage === "copy" && project.roles.design)
      return "design";
    if (project.currentStage === "copy" && !project.roles.design)
      return "implementation";
    if (project.currentStage === "design") return "implementation";
    return null;
  };

  const createProject = () => {
    if (!newProject.name.trim()) return;

    const selectedRoles = Object.keys(newProject.roles).filter(
      (role) => newProject.roles[role]
    );
    if (selectedRoles.length === 0) return;

    let initialStage;
    if (newProject.roles.copy) {
      initialStage = "copy";
    } else if (newProject.roles.design) {
      initialStage = "design";
    } else {
      initialStage = "implementation";
    }

    const project = {
      id: Date.now(),
      name: newProject.name,
      description: newProject.description,
      complexity: newProject.complexity,
      roles: { ...newProject.roles },
      assignees: { ...newProject.assignees },
      currentStage: initialStage,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
      stages: {
        copy: newProject.roles.copy ? "pending" : "not-applicable",
        design: newProject.roles.design ? "pending" : "not-applicable",
        implementation: "pending",
      },
      designStatus: newProject.roles.design ? "not-started" : null,
      implementationStatus: "not-started",
      history: [
        {
          action: "Proyecto creado",
          stage: initialStage,
          user: "Sistema",
          timestamp: new Date().toLocaleString(),
        },
      ],
    };

    project.stages[initialStage] = "in-progress";

    setProjects([...projects, project]);
    addNotification(`Nuevo proyecto creado: ${newProject.name}`, "success");

    setNewProject({
      name: "",
      description: "",
      complexity: "medium",
      roles: { copy: false, design: false, implementation: false },
      assignees: { copy: "", design: "", implementation: "" },
    });
    setShowNewProjectModal(false);
  };

  const updateAssignee = (projectId, stage, assignee) => {
    setProjects(
      projects.map((project) => {
        if (project.id === projectId) {
          const updatedProject = {
            ...project,
            assignees: { ...project.assignees, [stage]: assignee },
            history: [
              ...project.history,
              {
                action: `Asignado a ${assignee} en ${stage}`,
                stage: stage,
                user: "Usuario",
                timestamp: new Date().toLocaleString(),
              },
            ],
          };
          addNotification(
            `${project.name} asignado a ${assignee} en ${stage}`,
            "info"
          );
          return updatedProject;
        }
        return project;
      })
    );
  };

  const completeStage = (projectId) => {
    setProjects(
      projects.map((project) => {
        if (project.id === projectId) {
          const nextStage = getNextStage(project);
          const updatedProject = { ...project };

          updatedProject.stages[project.currentStage] = "completed";

          const historyEntry = {
            action: `Finalizada etapa: ${project.currentStage}`,
            stage: project.currentStage,
            user: project.assignees[project.currentStage] || "Usuario",
            timestamp: new Date().toLocaleString(),
          };

          if (nextStage) {
            updatedProject.currentStage = nextStage;
            updatedProject.stages[nextStage] = "in-progress";

            // Inicializar estado de la nueva etapa
            if (nextStage === "design") {
              updatedProject.designStatus = "not-started";
            } else if (nextStage === "implementation") {
              updatedProject.implementationStatus = "not-started";
            }

            addNotification(`${project.name} pasó a ${nextStage}`, "success");
          } else {
            updatedProject.completed = true;
            updatedProject.currentStage = null;
            addNotification(`¡Proyecto ${project.name} completado!`, "success");
          }

          updatedProject.history = [...project.history, historyEntry];

          return updatedProject;
        }
        return project;
      })
    );
  };

  const updateStageStatus = (projectId, stage, newStatus) => {
    setProjects(
      projects.map((project) => {
        if (project.id === projectId) {
          const updatedProject = { ...project };

          if (stage === "design") {
            updatedProject.designStatus = newStatus;
          } else if (stage === "implementation") {
            updatedProject.implementationStatus = newStatus;
          }

          const statusNames = {
            "not-started": "Sin iniciar",
            "in-progress": "En curso",
            "in-review": "En revisión QA",
          };

          updatedProject.history = [
            ...project.history,
            {
              action: `${stage} cambió a: ${statusNames[newStatus]}`,
              stage: stage,
              user: project.assignees[stage] || "Usuario",
              timestamp: new Date().toLocaleString(),
            },
          ];

          addNotification(
            `${project.name} - ${stage}: ${statusNames[newStatus]}`,
            "info"
          );

          return updatedProject;
        }
        return project;
      })
    );
  };

  const getProjectsForTab = (tabId) => {
    if (tabId === "dashboard") return projects;

    let filteredProjects = projects.filter((project) => {
      if (tabId === "copy") {
        return (
          project.roles.copy &&
          (project.currentStage === "copy" ||
            project.stages.copy === "completed")
        );
      }
      if (tabId === "design") {
        return (
          project.roles.design &&
          (project.currentStage === "design" ||
            project.stages.design === "completed")
        );
      }
      if (tabId === "implementation") {
        return project.currentStage === "implementation" || project.completed;
      }
      return false;
    });

    if (filters.complexity) {
      filteredProjects = filteredProjects.filter(
        (p) => p.complexity === filters.complexity
      );
    }
    if (filters.assignee) {
      filteredProjects = filteredProjects.filter((p) =>
        Object.values(p.assignees).includes(filters.assignee)
      );
    }
    if (filters.status) {
      if (filters.status === "completed") {
        filteredProjects = filteredProjects.filter((p) => p.completed);
      } else if (filters.status === "in-progress") {
        filteredProjects = filteredProjects.filter(
          (p) => !p.completed && p.currentStage && p.assignees[p.currentStage]
        );
      } else if (filters.status === "pending") {
        filteredProjects = filteredProjects.filter(
          (p) =>
            !p.completed && (!p.assignees[p.currentStage] || !p.currentStage)
        );
      }
    }

    return filteredProjects;
  };

  const getStageIcon = (stage, project) => {
    if (project.stages[stage] === "completed")
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    if (project.stages[stage] === "in-progress")
      return <Clock className="w-4 h-4 text-blue-500" />;
    if (project.stages[stage] === "not-applicable")
      return <div className="w-4 h-4 bg-gray-300 rounded-full" />;
    return <div className="w-4 h-4 bg-gray-200 rounded-full" />;
  };

  const getMetrics = () => {
    const totalProjects = projects.length;
    const completedProjects = projects.filter((p) => p.completed).length;
    const inProgressProjects = projects.filter(
      (p) => !p.completed && p.currentStage
    ).length;
    const pendingProjects = projects.filter(
      (p) => !p.completed && !p.currentStage
    ).length;

    const projectsByComplexity = {
      high: projects.filter((p) => p.complexity === "high").length,
      medium: projects.filter((p) => p.complexity === "medium").length,
      low: projects.filter((p) => p.complexity === "low").length,
    };

    const projectsByStage = {
      copy: projects.filter((p) => p.currentStage === "copy").length,
      design: projects.filter((p) => p.currentStage === "design").length,
      implementation: projects.filter(
        (p) => p.currentStage === "implementation"
      ).length,
    };

    return {
      totalProjects,
      completedProjects,
      inProgressProjects,
      pendingProjects,
      projectsByComplexity,
      projectsByStage,
      completionRate:
        totalProjects > 0
          ? Math.round((completedProjects / totalProjects) * 100)
          : 0,
    };
  };

  const metrics = getMetrics();
  const allTeamMembers = [
    ...new Set([
      ...teamMembers.copy,
      ...teamMembers.design,
      ...teamMembers.implementation,
    ]),
  ];

  const clearFilters = () => {
    setFilters({
      complexity: "",
      assignee: "",
      status: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Gestión de Equipos
            </h1>
            <p className="text-gray-600">
              Administra proyectos a través de Copy, Diseño e Implementación
            </p>
          </div>

          <div className="relative">
            <button
              className="relative p-2 text-gray-600 hover:text-gray-900"
              onClick={() => console.log("Toggle notifications")}
            >
              <Bell className="w-6 h-6" />
              {notifications.filter((n) => !n.read).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications.filter((n) => !n.read).length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const projectCount =
                tab.id === "dashboard"
                  ? 0
                  : getProjectsForTab(tab.id).filter((p) => !p.completed)
                      .length;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                  {projectCount > 0 && (
                    <span
                      className={`inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white ${tab.color} rounded-full`}
                    >
                      {projectCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mb-6 flex justify-between items-center">
          <div className="flex space-x-3">
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Nuevo Proyecto</span>
            </button>

            <button
              onClick={() => setShowTeamModal(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2 transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Gestionar Equipo</span>
            </button>

            {activeTab !== "dashboard" && (
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2 transition-colors"
              >
                <Filter className="w-4 h-4" />
                <span>Filtros</span>
              </button>
            )}
          </div>
        </div>

        {showFilters && activeTab !== "dashboard" && (
          <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
            <div className="flex flex-wrap gap-4 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Complejidad
                </label>
                <select
                  value={filters.complexity}
                  onChange={(e) =>
                    setFilters({ ...filters, complexity: e.target.value })
                  }
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Todas</option>
                  <option value="high">Alta</option>
                  <option value="medium">Media</option>
                  <option value="low">Baja</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Asignado a
                </label>
                <select
                  value={filters.assignee}
                  onChange={(e) =>
                    setFilters({ ...filters, assignee: e.target.value })
                  }
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Todos</option>
                  {allTeamMembers.map((member) => (
                    <option key={member} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Todos</option>
                  <option value="completed">Completados</option>
                  <option value="in-progress">En Progreso</option>
                  <option value="pending">Pendientes</option>
                </select>
              </div>

              <button
                onClick={clearFilters}
                className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
              >
                Limpiar
              </button>
            </div>
          </div>
        )}

        {activeTab === "dashboard" ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">
                      Total Proyectos
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {metrics.totalProjects}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">
                      Completados
                    </p>
                    <p className="text-2xl font-bold text-green-600">
                      {metrics.completedProjects}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">
                      En Progreso
                    </p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {metrics.inProgressProjects}
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-100 rounded-full">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600">
                      Tasa Completitud
                    </p>
                    <p className="text-2xl font-bold text-indigo-600">
                      {metrics.completionRate}%
                    </p>
                  </div>
                  <div className="p-3 bg-indigo-100 rounded-full">
                    <TrendingUp className="w-6 h-6 text-indigo-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Proyectos por Etapa
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Copy</span>
                    <span className="text-sm font-medium">
                      {metrics.projectsByStage.copy}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Diseño</span>
                    <span className="text-sm font-medium">
                      {metrics.projectsByStage.design}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Implementación
                    </span>
                    <span className="text-sm font-medium">
                      {metrics.projectsByStage.implementation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Por Complejidad
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Alta</span>
                    <span className="text-sm font-medium text-red-600">
                      {metrics.projectsByComplexity.high}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Media</span>
                    <span className="text-sm font-medium text-yellow-600">
                      {metrics.projectsByComplexity.medium}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Baja</span>
                    <span className="text-sm font-medium text-green-600">
                      {metrics.projectsByComplexity.low}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Proyectos Recientes
                </h3>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-3">
                {projects.slice(0, 5).map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {project.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {project.createdAt}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        project.completed
                          ? "bg-green-100 text-green-800"
                          : project.currentStage
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {getProjectStatus(project)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Notificaciones Recientes
                </h3>
                <Bell className="w-5 h-5 text-gray-400" />
              </div>
              <div className="space-y-3">
                {notifications.slice(0, 5).map((notification) => (
                  <div
                    key={notification.id}
                    className="flex items-start space-x-3 py-2 border-b border-gray-100 last:border-b-0"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        notification.type === "success"
                          ? "bg-green-500"
                          : notification.type === "info"
                          ? "bg-blue-500"
                          : "bg-gray-500"
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getProjectsForTab(activeTab).map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {project.name}
                  </h3>
                  <div className="flex flex-col items-end space-y-1">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full ${
                        project.completed
                          ? "bg-green-100 text-green-800"
                          : project.currentStage === activeTab
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {getProjectStatus(project)}
                    </span>
                    {project.complexity && (
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getComplexityColor(
                          project.complexity
                        )}`}
                      >
                        {project.complexity === "high"
                          ? "Alta"
                          : project.complexity === "medium"
                          ? "Media"
                          : "Baja"}
                      </span>
                    )}
                  </div>
                </div>

                {project.description && (
                  <p className="text-gray-600 text-sm mb-4">
                    {project.description}
                  </p>
                )}

                {project.assignees[activeTab] && (
                  <div className="mb-3 flex items-center space-x-2">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      Asignado a:{" "}
                      <span className="font-medium">
                        {project.assignees[activeTab]}
                      </span>
                    </span>
                  </div>
                )}

                <div className="flex items-center space-x-2 mb-4">
                  {["copy", "design", "implementation"].map((stage, index) => (
                    <React.Fragment key={stage}>
                      <div className="flex items-center space-x-1">
                        {getStageIcon(stage, project)}
                        <span className="text-xs capitalize">{stage}</span>
                      </div>
                      {index < 2 && project.roles[stage] !== false && (
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {project.roles[activeTab] && !project.completed && (
                  <div className="mb-3">
                    <label className="block text-xs text-gray-500 mb-1">
                      {project.assignees[activeTab] ? "Reasignar:" : "Asignar:"}
                    </label>
                    <select
                      value={project.assignees[activeTab] || ""}
                      onChange={(e) =>
                        updateAssignee(project.id, activeTab, e.target.value)
                      }
                      className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">Sin asignar</option>
                      {teamMembers[activeTab].map((member) => (
                        <option key={member} value={member}>
                          {member}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Stage Status Controls for Design and Implementation */}
                {project.currentStage === activeTab &&
                  (activeTab === "design" || activeTab === "implementation") &&
                  !project.completed && (
                    <div className="mb-3 p-3 bg-gray-50 rounded-lg border">
                      <label className="block text-xs font-medium text-gray-700 mb-2">
                        Estado de{" "}
                        {activeTab === "design" ? "Diseño" : "Implementación"}:
                      </label>
                      <div className="grid grid-cols-3 gap-1">
                        {[
                          {
                            key: "not-started",
                            label: "Sin iniciar",
                            color: "bg-gray-200 text-gray-700",
                          },
                          {
                            key: "in-progress",
                            label: "En curso",
                            color: "bg-blue-200 text-blue-800",
                          },
                          {
                            key: "in-review",
                            label: "En revisión QA",
                            color: "bg-yellow-200 text-yellow-800",
                          },
                        ].map((status) => {
                          const currentStatus =
                            activeTab === "design"
                              ? project.designStatus
                              : project.implementationStatus;
                          const isActive = currentStatus === status.key;
                          return (
                            <button
                              key={status.key}
                              onClick={() =>
                                updateStageStatus(
                                  project.id,
                                  activeTab,
                                  status.key
                                )
                              }
                              className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                                isActive
                                  ? status.color
                                  : "bg-white text-gray-600 border border-gray-300 hover:bg-gray-100"
                              }`}
                            >
                              {status.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">
                      {project.createdAt}
                    </span>
                    {project.history && project.history.length > 1 && (
                      <button
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center"
                        title="Ver historial"
                      >
                        <History className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  {project.currentStage === activeTab && !project.completed && (
                    <div className="flex space-x-2">
                      {/* Solo mostrar botón Finalizar si está en revisión QA o es Copy */}
                      {(activeTab === "copy" ||
                        (activeTab === "design" &&
                          project.designStatus === "in-review") ||
                        (activeTab === "implementation" &&
                          project.implementationStatus === "in-review")) && (
                        <button
                          onClick={() => completeStage(project.id)}
                          className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Finalizar
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {getProjectsForTab(activeTab).length === 0 &&
          activeTab !== "dashboard" && (
            <div className="text-center py-12">
              <User className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No hay proyectos
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {activeTab === "copy" && "No hay proyectos en la etapa de Copy"}
                {activeTab === "design" &&
                  "No hay proyectos en la etapa de Diseño"}
                {activeTab === "implementation" &&
                  "No hay proyectos en la etapa de Implementación"}
              </p>
            </div>
          )}
      </div>

      {showNewProjectModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Nuevo Proyecto
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del Proyecto *
                </label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) =>
                    setNewProject({ ...newProject, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ingresa el nombre del proyecto"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción (opcional)
                </label>
                <textarea
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject({
                      ...newProject,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Descripción del proyecto"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Complejidad
                </label>
                <select
                  value={newProject.complexity}
                  onChange={(e) =>
                    setNewProject({ ...newProject, complexity: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Roles que aplican y asignaciones: *
                </label>
                <div className="space-y-3">
                  {tabs.slice(1).map((tab) => (
                    <div
                      key={tab.id}
                      className="border rounded-lg p-3 bg-gray-50"
                    >
                      <label className="flex items-center mb-2">
                        <input
                          type="checkbox"
                          checked={newProject.roles[tab.id]}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              roles: {
                                ...newProject.roles,
                                [tab.id]: e.target.checked,
                              },
                              assignees: {
                                ...newProject.assignees,
                                [tab.id]: e.target.checked
                                  ? newProject.assignees[tab.id]
                                  : "",
                              },
                            })
                          }
                          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-gray-700 capitalize">
                          {tab.name}
                        </span>
                      </label>

                      {newProject.roles[tab.id] && (
                        <select
                          value={newProject.assignees[tab.id]}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              assignees: {
                                ...newProject.assignees,
                                [tab.id]: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">
                            Seleccionar persona (opcional)
                          </option>
                          {teamMembers[tab.id].map((member) => (
                            <option key={member} value={member}>
                              {member}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ))}
                </div>
                {Object.values(newProject.roles).every((role) => !role) && (
                  <p className="text-red-500 text-xs mt-1">
                    Debe seleccionar al menos un rol
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
              <button
                onClick={() => {
                  setShowNewProjectModal(false);
                  setNewProject({
                    name: "",
                    description: "",
                    complexity: "medium",
                    roles: {
                      copy: false,
                      design: false,
                      implementation: false,
                    },
                    assignees: { copy: "", design: "", implementation: "" },
                  });
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={createProject}
                disabled={
                  !newProject.name.trim() ||
                  Object.values(newProject.roles).every((role) => !role)
                }
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-md transition-colors"
              >
                Crear Proyecto
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Team Management Modal */}
      {showTeamModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Gestión del Equipo</h2>
              <button
                onClick={() => setShowTeamModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Agregar nuevo miembro */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Agregar Nuevo Miembro</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Ingresa el nombre del miembro"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Roles asignados: *
                    </label>
                    <div className="space-y-2">
                      {tabs.slice(1).map((tab) => (
                        <label key={tab.id} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={newMember.roles[tab.id]}
                            onChange={(e) => setNewMember({
                              ...newMember,
                              roles: { ...newMember.roles, [tab.id]: e.target.checked }
                            })}
                            className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="text-sm text-gray-700 capitalize">{tab.name}</span>
                        </label>
                      ))}
                    </div>
                    {Object.values(newMember.roles).every(role => !role) && (
                      <p className="text-red-500 text-xs mt-1">Debe seleccionar al menos un rol</p>
                    )}
                  </div>

                  <button
                    onClick={addTeamMember}
                    disabled={!newMember.name.trim() || Object.values(newMember.roles).every(role => !role)}
                    className="w-full px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-md transition-colors"
                  >
                    Agregar al Equipo
                  </button>
                </div>
              </div>

              {/* Lista actual del equipo */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Miembros Actuales</h3>
                <div className="space-y-4">
                  {tabs.slice(1).map((tab) => (
                    <div key={tab.id} className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center mb-3">
                        <tab.icon className="w-5 h-5 mr-2" />
                        <h4 className="font-medium text-gray-900 capitalize">{tab.name}</h4>
                        <span className="ml-2 bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                          {teamMembers[tab.id].length}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        {teamMembers[tab.id].length > 0 ? (
                          teamMembers[tab.id].map((member, index) => (
                            <div key={index} className="flex items-center justify-between bg-white px-3 py-2 rounded border">
                              <span className="text-sm text-gray-700">{member}</span>
                              <button
                                onClick={() => removeMemberFromRole(member, tab.id)}
                                className="text-red-500 hover:text-red-700 text-sm"
                                title="Remover del rol"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-500 text-sm italic">No hay miembros en este rol</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6 pt-4 border-t">
              <button
                onClick={() => setShowTeamModal(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


export default TeamManagementPlatform;