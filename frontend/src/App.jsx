import logo from './assets/build-right-logo.png'
import { useEffect, useState } from 'react'
import './App.css'

const dashboardSections = [
{ name: 'Overview', icon: '▦' },
{ name: 'Projects', icon: '▣' },
{ name: 'Requirements', icon: '☷' },
{ name: 'Test Cases', icon: '✓' },
{ name: 'Bugs', icon: '⚑' },
{ name: 'Reports', icon: '▤' },
]

function App() {
const [isLogin, setIsLogin] = useState(true)
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [message, setMessage] = useState('')
const [isLoading, setIsLoading] = useState(false)
const [user, setUser] = useState(() => {
  const token = sessionStorage.getItem('build_right_token')
  const savedUser = sessionStorage.getItem('build_right_user')

  if (!token || !savedUser) return null

  try {
    return JSON.parse(savedUser)
  } catch {
    return null
  }
})
const [activeSection, setActiveSection] = useState('Overview')
const [projectName, setProjectName] = useState('')
const [projectDescription, setProjectDescription] = useState('')
const [projects, setProjects] = useState([])

const [selectedProjectId, setSelectedProjectId] = useState('')
const [requirementTitle, setRequirementTitle] = useState('')
const [requirementDescription, setRequirementDescription] = useState('')
const [requirements, setRequirements] = useState([])
const [requirementMessage, setRequirementMessage] = useState('')
const [isRequirementLoading, setIsRequirementLoading] = useState(false)

const [selectedRequirementId, setSelectedRequirementId] = useState('')
const [testCaseTitle, setTestCaseTitle] = useState('')
const [testCaseSteps, setTestCaseSteps] = useState('')
const [testCaseExpectedResult, setTestCaseExpectedResult] = useState('')
const [testCases, setTestCases] = useState([])
const [testCaseMessage, setTestCaseMessage] = useState('')
const [isTestCaseLoading, setIsTestCaseLoading] = useState(false)
const [editingTestCaseId, setEditingTestCaseId] = useState(null)
const [reportTestCases, setReportTestCases] = useState([])
const [reportBugs, setReportBugs] = useState([])
const [isReportLoading, setIsReportLoading] = useState(false)
const [reportMessage, setReportMessage] = useState('')

const [bugTitle, setBugTitle] = useState('')
const [bugDescription, setBugDescription] = useState('')
const [bugReproductionSteps, setBugReproductionSteps] = useState('')
const [bugExpectedResult, setBugExpectedResult] = useState('')
const [bugActualResult, setBugActualResult] = useState('')
const [bugSeverity, setBugSeverity] = useState('MEDIUM')
const [bugPriority, setBugPriority] = useState('MEDIUM')

const [bugs, setBugs] = useState([])
const [bugMessage, setBugMessage] = useState('')
const [isBugLoading, setIsBugLoading] = useState(false)
const [editingBugId, setEditingBugId] = useState(null)

const [isDarkMode, setIsDarkMode] = useState(
  () => localStorage.getItem('build_right_theme') === 'dark'
)

// Save selected theme
useEffect(() => {
  localStorage.setItem(
    'build_right_theme',
    isDarkMode ? 'dark' : 'light'
  )
}, [isDarkMode])

useEffect(() => {
  if (!user) return

  const loadProjects = async () => {
    try {
      const token = sessionStorage.getItem('build_right_token')

      const response = await fetch('http://localhost:8080/api/projects', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const savedProjects = await response.json()
      setProjects(savedProjects)
    } catch (error) {
      console.error('Failed to load projects:', error)
      setMessage('Could not load saved projects.')
    }
  }

  loadProjects()
}, [user])

useEffect(() => {
  if (!selectedProjectId && projects.length > 0) {
    setSelectedProjectId(String(projects[0].id))
  }
}, [projects, selectedProjectId])

useEffect(() => {
  if (!selectedRequirementId && requirements.length > 0) {
    setSelectedRequirementId(String(requirements[0].id))
  }
}, [requirements, selectedRequirementId])

useEffect(() => {
  if (!['Requirements', 'Test Cases', 'Reports'].includes(activeSection) || !selectedProjectId || !user) {
    return
  }

  const loadRequirements = async () => {
    setIsRequirementLoading(true)
    setRequirementMessage('')

    try {
      const token = sessionStorage.getItem('build_right_token')

      const response = await fetch(
        `http://localhost:8080/api/requirements/project/${selectedProjectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const data = await response.json()
      setRequirements(data)
    } catch (error) {
      console.error('Failed to load requirements:', error)
      setRequirementMessage('Could not load requirements. Please try again.')
    } finally {
      setIsRequirementLoading(false)
    }
  }

  loadRequirements()
}, [activeSection, selectedProjectId, user])

useEffect(() => {
  if (activeSection !== 'Test Cases' || !selectedRequirementId || !user) {
    return
  }

  const loadTestCases = async () => {
    setIsTestCaseLoading(true)
    setTestCaseMessage('')

    try {
      const token = sessionStorage.getItem('build_right_token')

      const response = await fetch(
        `http://localhost:8080/api/test-cases/requirement/${selectedRequirementId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const data = await response.json()
      setTestCases(data)
    } catch (error) {
      console.error('Error loading test cases:', error)
      setTestCaseMessage('Could not load test cases. Please try again.')
    } finally {
      setIsTestCaseLoading(false)
    }
  }

  loadTestCases()
}, [activeSection, selectedRequirementId, user])

useEffect(() => {
  if (activeSection !== 'Bugs' || !selectedProjectId || !user) {
    return
  }

  const loadBugs = async () => {
    setIsBugLoading(true)
    setBugMessage('')

    try {
      const token = sessionStorage.getItem('build_right_token')

      const response = await fetch(
        `http://localhost:8080/api/bugs/project/${selectedProjectId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
      }

      const data = await response.json()
      setBugs(data)
    } catch (error) {
      console.error('Error loading bugs:', error)
      setBugMessage('Could not load bugs. Please try again.')
    } finally {
      setIsBugLoading(false)
    }
  }

  loadBugs()
}, [activeSection, selectedProjectId, user])

useEffect(() => {
  if (activeSection !== 'Reports' || !selectedProjectId || !user) {
    return
  }

  const loadReportData = async () => {
    setIsReportLoading(true)
    setReportMessage('')

    try {
      const token = sessionStorage.getItem('build_right_token')
      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const requirementsResponse = await fetch(
        `http://localhost:8080/api/requirements/project/${selectedProjectId}`,
        { headers }
      )

      if (!requirementsResponse.ok) {
        throw new Error(`Requirements request failed: ${requirementsResponse.status}`)
      }

      const projectRequirements = await requirementsResponse.json()

      const testCaseResponses = await Promise.all(
        projectRequirements.map((requirement) =>
          fetch(
            `http://localhost:8080/api/test-cases/requirement/${requirement.id}`,
            { headers }
          )
        )
      )

      if (testCaseResponses.some((response) => !response.ok)) {
        throw new Error('One or more test case requests failed')
      }

      const testCaseGroups = await Promise.all(
        testCaseResponses.map((response) => response.json())
      )

      const bugsResponse = await fetch(
        `http://localhost:8080/api/bugs/project/${selectedProjectId}`,
        { headers }
      )

      if (!bugsResponse.ok) {
        throw new Error(`Bugs request failed: ${bugsResponse.status}`)
      }

      const projectBugs = await bugsResponse.json()

      setReportTestCases(testCaseGroups.flat())
      setReportBugs(projectBugs)
    } catch (error) {
      console.error('Error loading report data:', error)
      setReportMessage('Could not load report data. Please try again.')
    } finally {
      setIsReportLoading(false)
    }
  }

  loadReportData()
}, [activeSection, selectedProjectId, user])

async function handleSubmit(event) {
event.preventDefault()
setMessage('')
setIsLoading(true)

const endpoint = isLogin
  ? 'http://localhost:8080/api/auth/login'
  : 'http://localhost:8080/api/auth/register'

const requestBody = isLogin
  ? { email, password }
  : { name, email, password }

try {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    setMessage(
      data.message ||
      data.error ||
      (response.status === 409
        ? 'This email is already registered. Please log in.'
        : `Request failed (${response.status}). Please try again.`)
    )
    return
  }

  if (isLogin) {
    if (data.token) {
      sessionStorage.setItem('build_right_token', data.token)
    }

    setUser({
      name: data.name || email.split('@')[0],
      email: data.email || email,
    })

    sessionStorage.setItem(
      'build_right_user',
      JSON.stringify({
        name: data.name || email.split('@')[0],
        email: data.email || email,
      })
    )
    
    setActiveSection('Overview')
  } else {
    setMessage('Account created successfully! You can now log in.')
    setIsLogin(true)
    setName('')
    setPassword('')
  }
} catch {
  setMessage(
    'Could not connect to the backend. Check that it is running and try again.'
  )
} finally {
  setIsLoading(false)
}

}

function handleLogout() {
sessionStorage.removeItem('build_right_token')
setUser(null)
setPassword('')
setMessage('')
setIsLogin(true)
setActiveSection('Overview')
}

if (user) {
return (
<main className={isDarkMode ? 'dashboard dark-mode' : 'dashboard'}>
<aside className="sidebar">
<div className="sidebar-brand">
<img src={logo} alt="build_right logo" />
</div>

      <p className="sidebar-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        {dashboardSections.map((section) => (
          <button
            key={section.name}
            type="button"
            className={
              activeSection === section.name
                ? 'nav-item active'
                : 'nav-item'
            }
            onClick={() => setActiveSection(section.name)}
          >
            <span className="nav-icon">{section.icon}</span>
            {section.name}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="user-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="sidebar-user">
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>
        <button
          className="logout-button"
          type="button"
          onClick={handleLogout}
          title="Log out"
          aria-label="Log out"
        >
          ↪
        </button>
      </div>
    </aside>

    <section className="dashboard-main">
      <header className="dashboard-header">
        <div>
          <p className="breadcrumb">Workspace / {activeSection}</p>
          <h1>
            {activeSection === 'Overview'
              ? 'Dashboard'
              : activeSection}
          </h1>
        </div>
        <div className="header-profile">
          <span className="status-dot" />
          {user.name}

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setIsDarkMode((previous) => !previous)}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              <svg viewBox="0 0 24 24" width="20" height="20"
                  fill="none" stroke="currentColor"
                  strokeWidth="1.8" strokeLinecap="round"
                  strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20"
                  fill="none" stroke="currentColor"
                  strokeWidth="1.8" strokeLinecap="round"
                  strokeLinejoin="round">
                <path
                  transform="translate(24 0) scale(-1 1)"
                  d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {activeSection === 'Overview' ? (
        <div className="dashboard-content">
          <section className="welcome-banner">
            <div>
              <p className="eyebrow">YOUR QUALITY WORKSPACE</p>
              <h2>Welcome back, {user.name}!</h2>
              <p>
                Plan your work, organize test cases, and improve
                software quality—all in one place.
              </p>
            </div>
            <div className="welcome-symbol">✦</div>
          </section>

          <div className="section-heading">
            <div>
              <h2>Workspace overview</h2>
              <p>Keep track of your software quality activities.</p>
            </div>
          </div>

          <div className="stats-grid">
            <article className="stat-card">
              <div className="stat-icon purple">▣</div>
              <p>Total projects</p>
              <strong>0</strong>
              <span>No projects created yet</span>
            </article>

            <article className="stat-card">
              <div className="stat-icon blue">☷</div>
              <p>Requirements</p>
              <strong>0</strong>
              <span>Track what to build</span>
            </article>

            <article className="stat-card">
              <div className="stat-icon green">✓</div>
              <p>Test cases</p>
              <strong>0</strong>
              <span>Validate your features</span>
            </article>

            <article className="stat-card">
              <div className="stat-icon orange">⚑</div>
              <p>Open bugs</p>
              <strong>0</strong>
              <span>Track issues to resolve</span>
            </article>
          </div>

          <section className="recent-panel">
            <div>
              <h2>Get started</h2>
              <p>Your workspace is ready for its first project.</p>
            </div>
            <button
              className="primary-action"
              type="button"
              onClick={() => setActiveSection('Projects')}
            >
              Explore projects <span>→</span>
            </button>
          </section>

          <p className="dashboard-note">
            Project statistics will appear here as you add real data.
          </p>
        </div>
      ) : (
        <div className="dashboard-content">
          <section className="section-placeholder">
            <div className="placeholder-icon">
              {dashboardSections.find(
                (section) => section.name === activeSection
              )?.icon}
            </div>
            <h2>{activeSection}</h2>
           
          {activeSection === 'Projects' && (
            <>
              <form
                className="project-form"
                onSubmit={async (event) => {
                  event.preventDefault()
                  setMessage('Creating project...')

                  try {
                    const token = sessionStorage.getItem('build_right_token')

                    const response = await fetch('http://localhost:8080/api/projects', {
                      method: 'POST',
                      headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({
                        name: projectName.trim(),
                        description: projectDescription.trim(),
                      }),
                    })

                    if (!response.ok) {
                      throw new Error(`Request failed: ${response.status}`)
                    }

                    const savedProject = await response.json()

                    setProjects((currentProjects) => [
                      ...currentProjects,
                      savedProject,
                    ])

                    setProjectName('')
                    setProjectDescription('')
                    setMessage('Project created successfully!')
                  } catch (error) {
                    console.error('Project creation failed:', error)
                    setMessage('Could not create project. Please check your login and backend.')
                  }
                }}
              >

                <label>
                  Project name
                  <input
                    type="text"
                    placeholder="e.g. E-commerce Testing Platform"
                    value={projectName}
                    onChange={(event) => setProjectName(event.target.value)}
                    required
                  />
                </label>

                <label>
                  Project description
                  <textarea
                    placeholder="Describe what your project will do..."
                    value={projectDescription}
                    onChange={(event) =>
                      setProjectDescription(event.target.value)
                    }
                    rows={4}
                    required
                  />
                </label>

                <button className="primary-action" type="submit">
                  Create project
                </button>
              </form>

              {projects.length > 0 && (
                <div className="projects-list">
                  <h3>Your projects</h3>

                  {projects.map((project) => (
                    <article className="project-card" key={project.id}>
                      <h4>{project.name}</h4>
                      <p>{project.description}</p>
                    </article>
                  ))}
                </div>
              )}

              {message && <p role="status">{message}</p>}
            </>
          )}

          {activeSection === 'Requirements' && (
            <div className="requirements-container">
              <h3>Project Requirements</h3>

              {projects.length === 0 ? (
                <p>Please create a project first.</p>
              ) : (
                <>
                  <form
                    className="project-form"
                    onSubmit={async (event) => {
                      event.preventDefault()
                      setRequirementMessage('Creating requirement...')

                      try {
                        const token = sessionStorage.getItem('build_right_token')

                        const response = await fetch(
                          `http://localhost:8080/api/requirements/project/${selectedProjectId}`,
                          {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                              title: requirementTitle.trim(),
                              description: requirementDescription.trim(),
                            }),
                          }
                        )

                        if (!response.ok) {
                          throw new Error(`Request failed: ${response.status}`)
                        }

                        const savedRequirement = await response.json()

                        setRequirements((current) => [
                          ...current,
                          savedRequirement,
                        ])

                        setRequirementTitle('')
                        setRequirementDescription('')
                        setRequirementMessage('Requirement created successfully!')
                      } catch (error) {
                        console.error('Requirement creation failed:', error)
                        setRequirementMessage(
                          'Could not create requirement. Please check your login and backend.'
                        )
                      }
                    }}
                  >
                    <label>
                      Select project
                      <select
                        value={selectedProjectId}
                        onChange={(event) =>
                          setSelectedProjectId(event.target.value)
                        }
                        required
                      >
                        {projects.map((project) => (
                          <option key={project.id} value={String(project.id)}>
                            {project.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      Requirement title
                      <input
                        type="text"
                        placeholder="e.g. User Login Functionality"
                        value={requirementTitle}
                        onChange={(event) =>
                          setRequirementTitle(event.target.value)
                        }
                        required
                      />
                    </label>

                    <label>
                      Requirement description
                      <textarea
                        placeholder="Describe what the application should do..."
                        value={requirementDescription}
                        onChange={(event) =>
                          setRequirementDescription(event.target.value)
                        }
                        rows={4}
                      />
                    </label>

                    <button
                      className="primary-action"
                      type="submit"
                      disabled={!selectedProjectId}
                    >
                      Add requirement
                    </button>
                  </form>

                  {requirementMessage && (
                    <p role="status">{requirementMessage}</p>
                  )}

                  <div className="requirements-list">
                    <h3>Saved requirements</h3>

                    {isRequirementLoading ? (
                      <p>Loading requirements...</p>
                    ) : requirements.length === 0 ? (
                      <p>No requirements added to this project yet.</p>
                    ) : (
                      requirements.map((requirement) => (
                        <article
                          className="project-card"
                          key={requirement.id}
                        >
                          <h4>{requirement.title}</h4>
                          <p>{requirement.description}</p>
                        </article>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === 'Test Cases' && (
            <div className="test-cases-container">
              <h2>Test Case Management</h2>
              <p>Create and manage test cases for your requirements.</p>

              {requirements.length === 0 ? (
                <p>Please create a requirement first.</p>
              ) : (
                <>
                  <div className="test-case-form">
                    <h3>
                      {editingTestCaseId !== null ? 'Edit Test Case' : 'Create Test Case'}
                    </h3>
                    <label>Select Requirement</label>
                    <select
                      value={selectedRequirementId}
                      onChange={(e) => setSelectedRequirementId(e.target.value)}
                    >
                      {requirements.map((requirement) => (
                        <option key={requirement.id} value={requirement.id}>
                          {requirement.title}
                        </option>
                      ))}
                    </select>

                    <form onSubmit={async (e) => {
                      e.preventDefault()
                      setIsTestCaseLoading(true)
                      setTestCaseMessage('')

                      try {
                        const token = sessionStorage.getItem('build_right_token')

                        const isEditing = editingTestCaseId !== null

                        const url = isEditing
                          ? `http://localhost:8080/api/test-cases/${editingTestCaseId}`
                          : `http://localhost:8080/api/test-cases/requirement/${selectedRequirementId}`

                        const response = await fetch(url, {
                          method: isEditing ? 'PUT' : 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            title: testCaseTitle,
                            steps: testCaseSteps,
                            expectedResult: testCaseExpectedResult,
                          }),
                        })

                        if (!response.ok) {
                          throw new Error(`Request failed: ${response.status}`)
                        }

                        const savedTestCase = await response.json()

                        if (isEditing) {
                          setTestCases((previous) =>
                            previous.map((item) =>
                              item.id === editingTestCaseId ? savedTestCase : item
                            )
                          )
                          setTestCaseMessage('Test case updated successfully!')
                        } else {
                          setTestCases((previous) => [...previous, savedTestCase])
                          setTestCaseMessage('Test case created successfully!')
                        }

                        setTestCaseTitle('')
                        setTestCaseSteps('')
                        setTestCaseExpectedResult('')
                        setEditingTestCaseId(null)

                      } catch (error) {
                        console.error('Error saving test case:', error)
                        setTestCaseMessage('Could not save test case. Please try again.')
                      } finally {
                        setIsTestCaseLoading(false)
                      }
                    }}>
                      <label>Test Case Title</label>
                      <input
                        type="text"
                        value={testCaseTitle}
                        onChange={(e) => setTestCaseTitle(e.target.value)}
                        placeholder="e.g. Verify login with valid credentials"
                        required
                      />

                      <label>Test Steps</label>
                      <textarea
                        value={testCaseSteps}
                        onChange={(e) => setTestCaseSteps(e.target.value)}
                        placeholder="Enter the steps to execute the test"
                        required
                      />

                      <label>Expected Result</label>
                      <textarea
                        value={testCaseExpectedResult}
                        onChange={(e) => setTestCaseExpectedResult(e.target.value)}
                        placeholder="Describe the expected outcome"
                        required
                      />

                      <button type="submit" disabled={isTestCaseLoading}>
                        {isTestCaseLoading
                          ? 'Saving...'
                          : editingTestCaseId !== null
                            ? 'Update Test Case'
                            : 'Create Test Case'}
                      </button>
                    </form>
                  </div>

                  {testCaseMessage && (
                    <p role="status">{testCaseMessage}</p>
                  )}

                  <div className="test-cases-list">
                    <h3>Saved test cases</h3>

                    {isTestCaseLoading ? (
                      <p>Loading test cases...</p>
                    ) : testCases.length === 0 ? (
                      <p>No test cases added to this requirement yet.</p>
                    ) : (
                      testCases.map((testCase) => (
                        <article className="project-card" key={testCase.id}>
                          <h4>{testCase.title}</h4>
                          <p><strong>Steps:</strong> {testCase.steps}</p>
                          <p><strong>Expected result:</strong> {testCase.expectedResult}</p>
                          
                          <div className="test-case-status">
                            <label>Status:</label>
                            <select
                              value={testCase.status}
                              onChange={async (e) => {
                                const newStatus = e.target.value

                                try {
                                  const token = sessionStorage.getItem('build_right_token')

                                  const response = await fetch(
                                    `http://localhost:8080/api/test-cases/${testCase.id}/status?status=${newStatus}`,
                                    {
                                      method: 'PATCH',
                                      headers: {
                                        Authorization: `Bearer ${token}`,
                                      },
                                    }
                                  )

                                  if (!response.ok) {
                                    throw new Error(`Request failed: ${response.status}`)
                                  }

                                  setTestCases((previous) =>
                                    previous.map((item) =>
                                      item.id === testCase.id
                                        ? { ...item, status: newStatus }
                                        : item
                                    )
                                  )
                                } catch (error) {
                                  console.error('Error updating test case status:', error)
                                  setTestCaseMessage('Could not update test case status.')
                                }
                              }}
                            >
                              <option value="NOT_RUN">Not Run</option>
                              <option value="PASS">Pass</option>
                              <option value="FAIL">Fail</option>
                            </select>
                          </div>                          
                          <div className="test-case-actions">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingTestCaseId(testCase.id)
                                setTestCaseTitle(testCase.title)
                                setTestCaseSteps(testCase.steps)
                                setTestCaseExpectedResult(testCase.expectedResult)
                                setTestCaseMessage('Editing test case...')
                              }}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={async () => {
                                const confirmed = window.confirm(
                                  'Are you sure you want to delete this test case?'
                                )

                                if (!confirmed) return

                                try {
                                  const token = sessionStorage.getItem('build_right_token')

                                  const response = await fetch(
                                    `http://localhost:8080/api/test-cases/${testCase.id}`,
                                    {
                                      method: 'DELETE',
                                      headers: {
                                        Authorization: `Bearer ${token}`,
                                      },
                                    }
                                  )

                                  if (!response.ok) {
                                    throw new Error(`Request failed: ${response.status}`)
                                  }

                                  setTestCases((previous) =>
                                    previous.filter((item) => item.id !== testCase.id)
                                  )

                                  if (editingTestCaseId === testCase.id) {
                                    setEditingTestCaseId(null)
                                    setTestCaseTitle('')
                                    setTestCaseSteps('')
                                    setTestCaseExpectedResult('')
                                  }

                                  setTestCaseMessage('Test case deleted successfully!')
                                } catch (error) {
                                  console.error('Error deleting test case:', error)
                                  setTestCaseMessage('Could not delete test case. Please try again.')
                                }
                              }}
                            >
                              Delete
                            </button>

                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === 'Bugs' && (
            <div className="bugs-container">
              <h2>Bug Tracking</h2>
              <p>Report, track, and manage bugs in your projects.</p>

              {projects.length === 0 ? (
                <p>Please create a project first.</p>
              ) : (
                <>
                  <form
                    className="project-form"
                    onSubmit={async (event) => {
                      event.preventDefault()
                      setIsBugLoading(true)
                      setBugMessage('')

                      try {
                        const token = sessionStorage.getItem('build_right_token')

                        const response = await fetch(
                          editingBugId !== null
                            ? `http://localhost:8080/api/bugs/${editingBugId}`
                            : `http://localhost:8080/api/bugs/project/${selectedProjectId}`,
                          {
                            method: editingBugId !== null ? 'PUT' : 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                              Authorization: `Bearer ${token}`,
                            },
                            body: JSON.stringify({
                              title: bugTitle.trim(),
                              description: bugDescription.trim(),
                              reproductionSteps: bugReproductionSteps.trim(),
                              expectedResult: bugExpectedResult.trim(),
                              actualResult: bugActualResult.trim(),
                              severity: bugSeverity,
                              priority: bugPriority,
                            }),
                          }
                        )

                        if (!response.ok) {
                          throw new Error(`Request failed: ${response.status}`)
                        }

                        const savedBug = await response.json()

                        if (editingBugId !== null) {
                          setBugs((current) =>
                            current.map((bug) =>
                              bug.id === editingBugId ? savedBug : bug
                            )
                          )
                          setBugMessage('Bug updated successfully!')
                        } else {
                          setBugs((current) => [...current, savedBug])
                          setBugMessage('Bug reported successfully!')
                        }

                        setBugTitle('')
                        setBugDescription('')
                        setBugReproductionSteps('')
                        setBugExpectedResult('')
                        setBugActualResult('')
                        setBugSeverity('MEDIUM')
                        setBugPriority('MEDIUM')
                        setEditingBugId(null)

                      } catch (error) {
                        console.error('Bug creation failed:', error)
                        setBugMessage('Could not report bug. Please try again.')
                      } finally {
                        setIsBugLoading(false)
                      }
                    }}
                  >

                  <label>
                    Select project
                    <select
                      value={selectedProjectId}
                      onChange={(event) => {
                        setSelectedProjectId(event.target.value)
                        setBugs([])
                      }}
                      required
                    >
                      <option value="">Select a project</option>
                      {projects.map((project) => (
                        <option key={project.id} value={String(project.id)}>
                          {project.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Bug title
                    <input
                      type="text"
                      placeholder="e.g. Login button not responding"
                      value={bugTitle}
                      onChange={(event) => setBugTitle(event.target.value)}
                      required
                    />
                  </label>

                  <label>
                    Bug description
                    <textarea
                      placeholder="Describe the bug you encountered..."
                      value={bugDescription}
                      onChange={(event) => setBugDescription(event.target.value)}
                      rows={4}
                      required
                    />
                  </label>

                  <label>
                    Reproduction steps
                    <textarea
                      placeholder="1. Open the login page&#10;2. Enter valid credentials&#10;3. Click Login"
                      value={bugReproductionSteps}
                      onChange={(event) =>
                        setBugReproductionSteps(event.target.value)
                      }
                      rows={4}
                      required
                    />
                  </label>

                  <label>
                    Expected result
                    <textarea
                      placeholder="What should happen?"
                      value={bugExpectedResult}
                      onChange={(event) => setBugExpectedResult(event.target.value)}
                      rows={3}
                      required
                    />
                  </label>

                  <label>
                    Actual result
                    <textarea
                      placeholder="What actually happened?"
                      value={bugActualResult}
                      onChange={(event) => setBugActualResult(event.target.value)}
                      rows={3}
                      required
                    />
                  </label>

                  <label>
                    Severity
                    <select
                      value={bugSeverity}
                      onChange={(event) => setBugSeverity(event.target.value)}
                      required
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                      <option value="CRITICAL">Critical</option>
                    </select>
                  </label>

                  <label>
                    Priority
                    <select
                      value={bugPriority}
                      onChange={(event) => setBugPriority(event.target.value)}
                      required
                    >
                      <option value="LOW">Low</option>
                      <option value="MEDIUM">Medium</option>
                      <option value="HIGH">High</option>
                    </select>
                  </label>

                  <button
                    className="primary-action"
                    type="submit"
                    disabled={isBugLoading || !selectedProjectId}
                  >
                    {isBugLoading
                      ? editingBugId !== null
                        ? 'Updating bug...'
                        : 'Saving bug...'
                      : editingBugId !== null
                        ? 'Update Bug'
                        : 'Report Bug'}
                  </button>

                  </form>

                  {bugMessage && (
                    <p role="status">{bugMessage}</p>
                  )}

                  <div className="bugs-list">
                    <h3>Saved Bugs</h3>

                    {isBugLoading ? (
                      <p>Loading bugs...</p>
                    ) : bugs.length === 0 ? (
                      <p>No bugs reported for this project yet.</p>
                    ) : (
                      bugs.map((bug) => (
                        <article className="project-card" key={bug.id}>
                          <h4>{bug.title}</h4>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingBugId(bug.id)
                              setBugTitle(bug.title)
                              setBugDescription(bug.description)
                              setBugReproductionSteps(bug.reproductionSteps)
                              setBugExpectedResult(bug.expectedResult)
                              setBugActualResult(bug.actualResult)
                              setBugSeverity(bug.severity)
                              setBugPriority(bug.priority)
                              setBugMessage('Editing bug...')
                            }}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={async () => {
                              const confirmed = window.confirm(
                                `Delete bug "${bug.title}"?`
                              )

                              if (!confirmed) return

                              try {
                                const token = sessionStorage.getItem('build_right_token')
                                const response = await fetch(
                                  `http://localhost:8080/api/bugs/${bug.id}`,
                                  {
                                    method: 'DELETE',
                                    headers: {
                                      Authorization: `Bearer ${token}`,
                                    },
                                  }
                                )

                                if (!response.ok) {
                                  throw new Error(`Request failed: ${response.status}`)
                                }

                                setBugs((current) =>
                                  current.filter((item) => item.id !== bug.id)
                                )

                                if (editingBugId === bug.id) {
                                  setEditingBugId(null)
                                  setBugTitle('')
                                  setBugDescription('')
                                  setBugReproductionSteps('')
                                  setBugExpectedResult('')
                                  setBugActualResult('')
                                  setBugSeverity('MEDIUM')
                                  setBugPriority('MEDIUM')
                                }

                                setBugMessage('Bug deleted successfully!')
                              } catch (error) {
                                console.error('Error deleting bug:', error)
                                setBugMessage('Could not delete bug. Please try again.')
                              }
                            }}
                          >
                            Delete
                          </button>

                          <p>{bug.description}</p>
                          <p><strong>Severity:</strong> {bug.severity}</p>
                          <p><strong>Priority:</strong> {bug.priority}</p>
                          
                          <div className="bug-status">
                            <label>
                              Status
                              <select
                                value={bug.status}
                                onChange={async (event) => {
                                  const newStatus = event.target.value

                                  try {
                                    const token = sessionStorage.getItem('build_right_token')

                                    const response = await fetch(
                                      `http://localhost:8080/api/bugs/${bug.id}/status?status=${newStatus}`,
                                      {
                                        method: 'PATCH',
                                        headers: {
                                          Authorization: `Bearer ${token}`,
                                        },
                                      }
                                    )

                                    if (!response.ok) {
                                      throw new Error(`Request failed: ${response.status}`)
                                    }

                                    setBugs((current) =>
                                      current.map((item) =>
                                        item.id === bug.id
                                          ? { ...item, status: newStatus }
                                          : item
                                      )
                                    )
                                  } catch (error) {
                                    console.error('Error updating bug status:', error)
                                    setBugMessage('Could not update bug status. Please try again.')
                                  }
                                }}
                              >
                                <option value="OPEN">Open</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="RESOLVED">Resolved</option>
                                <option value="CLOSED">Closed</option>
                              </select>
                            </label>
                          </div>

                          <p><strong>Reproduction steps:</strong> {bug.reproductionSteps}</p>
                          <p><strong>Expected result:</strong> {bug.expectedResult}</p>
                          <p><strong>Actual result:</strong> {bug.actualResult}</p>
                        </article>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {activeSection === 'Reports' && (
            <div className="reports-container">
              <h2>Reports</h2>

              <label>
                Select project
                <select
                  value={selectedProjectId}
                  onChange={(event) => setSelectedProjectId(event.target.value)}
                  required
                >
                  {projects.map((project) => (
                    <option key={project.id} value={String(project.id)}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </label>

              {!selectedProjectId ? (
                <p>Please select a project to view its report.</p>
              ) : isReportLoading ? (
                <p>Loading report...</p>
              ) : reportMessage ? (
                <p role="status">{reportMessage}</p>
              ) : (
                <>
                  <div className="report-summary">
                    <div className="project-card">
                      <h3>Total Test Cases</h3>
                      <p>{reportTestCases.length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Passed</h3>
                      <p>{reportTestCases.filter((testCase) => testCase.status === 'PASS').length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Failed</h3>
                      <p>{reportTestCases.filter((testCase) => testCase.status === 'FAIL').length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Not Run</h3>
                      <p>{reportTestCases.filter((testCase) => testCase.status === 'NOT_RUN').length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Total Bugs</h3>
                      <p>{reportBugs.length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Open Bugs</h3>
                      <p>{reportBugs.filter((bug) => bug.status === 'OPEN').length}</p>
                    </div>

                    <div className="project-card">
                      <h3>In Progress Bugs</h3>
                      <p>{reportBugs.filter((bug) => bug.status === 'IN_PROGRESS').length}</p>
                    </div>

                    <div className="project-card">
                      <h3>Resolved Bugs</h3>
                      <p>{reportBugs.filter((bug) => bug.status === 'RESOLVED').length}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

        </section>
      </div>
    )}
  </section>
</main>
)
}

return (
<main className="auth-page">
<section className="auth-card">
<div className="brand">
<img src={logo} alt="build_right logo" className="brand-logo" />
</div>

    <p className="subtitle">
      Build smarter. Test better. Ship with confidence.
    </p>

    <div className="auth-tabs">
      <button
        type="button"
        className={isLogin ? 'tab active' : 'tab'}
        onClick={() => {
          setIsLogin(true)
          setMessage('')
        }}
      >
        Login
      </button>

      <button
        type="button"
        className={!isLogin ? 'tab active' : 'tab'}
        onClick={() => {
          setIsLogin(false)
          setMessage('')
        }}
      >
        Register
      </button>
    </div>

    <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>

    <p className="form-description">
      {isLogin
        ? 'Log in to continue to your workspace.'
        : 'Create an account to get started.'}
    </p>

    <form onSubmit={handleSubmit}>
      {!isLogin && (
        <label>
          Full name
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
      )}

      <label>
        Email address
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />
      </label>

      <button
        className="submit-button"
        type="submit"
        disabled={isLoading}
      >
        {isLoading
          ? 'Please wait...'
          : isLogin
            ? 'Login'
            : 'Create account'}
      </button>
    </form>

    {message && (
      <p className="form-description" role="status" aria-live="polite">
        {message}
      </p>
    )}

    <p className="footer-text">
      Your workspace for better software quality.
    </p>
  </section>
</main>

)
}

export default App