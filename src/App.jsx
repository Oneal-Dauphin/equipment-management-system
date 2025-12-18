// We're importing the necessary React hooks to manage our application's state and side effects.
import React, { useState, useEffect } from 'react';
// Lucide-React provides us with beautiful, customizable icons for our dashboard.
import {
  LayoutDashboard,
  Laptop,
  Users,
  Clipboard,
  FileText,
  User,
  Menu,
  LogOut
} from 'lucide-react';
import * as XLSX from 'xlsx';
import bnrLogo from './assets/bnr-logo.jpg';
import otherImg from './assets/OTHER.jpg';


// The main App component that holds all of our application's logic and UI.
function App() {
  // We're using React's useState hook to manage our application's state.
  // The state is also initialized from localStorage to persist data between sessions.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOTPVerified, setIsOTPVerified] = useState(false);
  const [currentPage, setCurrentPage] = useState(localStorage.getItem('currentPage') || 'dashboard');
  const [assets, setAssets] = useState(JSON.parse(localStorage.getItem('assets')) || []);
  const [employees, setEmployees] = useState(JSON.parse(localStorage.getItem('employees')) || []);
  const [assignments, setAssignments] = useState(JSON.parse(localStorage.getItem('assignments')) || []);

  // We'll use this state to manage the sidebar's visibility on mobile.
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // This useEffect hook is a "side effect" that runs whenever our key data states change.
  // It automatically saves our data to localStorage.
  useEffect(() => {
    localStorage.setItem('isLoggedIn', isLoggedIn);
    localStorage.setItem('isOTPVerified', isOTPVerified);
    localStorage.setItem('currentPage', currentPage);
    localStorage.setItem('assets', JSON.stringify(assets));
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }, [isLoggedIn, isOTPVerified, currentPage, assets, employees, assignments]);

  // A function to handle the logout process. It resets the state and localStorage.
  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsOTPVerified(false);
    localStorage.clear();
    // This will trigger a re-render of the component to the login page.
  };

  // --------------------------------------------------------------------------
  // The following components are rendered conditionally based on the application state.
  // This is a common pattern in single-page applications.
  // --------------------------------------------------------------------------

  // A component for the Login page.
  const LoginPage = () => (
    <div className="min-h-screen flex items-center justify-center p-6 flex-1" style={{ backgroundImage: `url(${otherImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-xl">
        <div className="flex justify-center mb-4">
          <img src={bnrLogo} alt="IEMS Logo" className="w-12 h-12 rounded-full object-cover" />
        </div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">IT Equipment Management System</h2>
        <p className="text-center text-gray-500 mb-8">Please log in to your account</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          setIsLoggedIn(true);
        }} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
            <input id="username" type="text" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input id="password" type="password" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
          </div>
          <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200">
            Log In
          </button>
        </form>
      </div>
    </div>
  );

  // A component for the OTP verification page.
  const OTPPage = () => {
    const [otp, setOtp] = useState('');
    const [error, setError] = useState(false);
    const correctOTP = '123456';

    const handleSubmit = (e) => {
      e.preventDefault();
      if (otp === correctOTP) {
        setIsOTPVerified(true);
        setCurrentPage('dashboard'); // land on dashboard after OTP
      } else {
        setError(true);
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-6 flex-1" style={{ backgroundImage: `url(${otherImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-xl">
          <div className="flex justify-center mb-4">
            <img src={bnrLogo} alt="IEMS Logo" className="w-12 h-12 rounded-full object-cover" />
          </div>
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Two-Factor Authentication</h2>
          <p className="text-center text-gray-500 mb-8">Please enter the 6-digit OTP sent to your registered device.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700">OTP Code</label>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-center tracking-widest text-lg font-mono focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
                maxLength="6"
              />
            </div>
            {error && <p className="text-red-500 text-sm text-center">Invalid OTP. Please try again.</p>}
            <button type="submit" className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200">
              Verify OTP
            </button>
          </form>
        </div>
      </div>
    );
  };

  // A component for the main sidebar navigation.
  const Sidebar = () => (
    <aside className={`sidebar fixed inset-y-0 left-0 z-50 w-64 h-screen flex-shrink-0 flex-col bg-gray-800 text-white rounded-r-3xl md:static md:flex transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'open' : ''}`}>
      <div className="flex items-center p-4">
        <img src={bnrLogo} alt="IEMS Logo" className="w-10 h-10 rounded-full mr-3 object-cover" />
        <h1 className="text-xl font-bold">IEMS</h1>
      </div>
      <nav className="flex-1 overflow-y-auto">
        {[
          { name: 'Dashboard', page: 'dashboard', icon: <LayoutDashboard className="w-6 h-6 mr-3" /> },
          { name: 'Assets Management', page: 'assets', icon: <Laptop className="w-6 h-6 mr-3" /> },
          { name: 'Employee Management', page: 'employees', icon: <Users className="w-6 h-6 mr-3" /> },
          { name: 'Assignment Management', page: 'assignments', icon: <Clipboard className="w-6 h-6 mr-3" /> },
          { name: 'Search & Reporting', page: 'reports', icon: <FileText className="w-6 h-6 mr-3" /> }
        ].map(item => (
          <button
            key={item.page}
            className={`flex items-center p-3 w-full text-left transition-colors duration-200 hover:bg-gray-700 ${currentPage === item.page ? 'bg-gray-700' : ''}`}
            onClick={() => {
              setCurrentPage(item.page);
              setIsSidebarOpen(false);
            }}
          >
            {item.icon}
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );

  // A component for the main header at the top of the content area.
  const Header = () => (
    <header className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm mb-6">
      <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-200">
        <Menu className="w-6 h-6" />
      </button>
      <h2 className="text-xl font-semibold">
        {currentPage.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
      </h2>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">O'Neal</span>
        <button onClick={handleLogout} className="flex items-center text-gray-500 hover:text-red-500 transition-colors duration-200" aria-label="Logout">
          <User className="text-gray-500 w-6 h-6" />
          <LogOut className="w-6 h-6 ml-2" />
          <span className="ml-2">Logout</span>
        </button>
      </div>
    </header>
  );

  // A component for the Dashboard page content.
  const DashboardPage = () => {
    const assignedAssets = assignments.filter(a => a.isActive).length;
    const totalEmployees = employees.length;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-lg shadow-md text-white flex flex-col items-center justify-center bg-red-500">
          <div className="text-4xl font-bold">{assets.length}</div>
          <div className="text-sm font-semibold">TOTAL ASSETS</div>
        </div>
        <div className="p-6 rounded-lg shadow-md text-white flex flex-col items-center justify-center bg-orange-500">
          <div className="text-4xl font-bold">{assignedAssets}</div>
          <div className="text-sm font-semibold">ASSIGNED ASSETS</div>
        </div>
        <div className="p-6 rounded-lg shadow-md text-white flex flex-col items-center justify-center bg-blue-500">
          <div className="text-4xl font-bold">{totalEmployees}</div>
          <div className="text-sm font-semibold">TOTAL EMPLOYEES</div>
        </div>
        <div className="p-6 rounded-lg shadow-md text-white flex flex-col items-center justify-center bg-green-500">
          <div className="text-4xl font-bold">{assets.length - assignedAssets}</div>
          <div className="text-sm font-semibold">AVAILABLE ASSETS</div>
        </div>
      </div>
    );
  };

  // A component for the Assets management page.
  const AssetsPage = () => {
    const [formData, setFormData] = useState({ model: '', type: 'Laptop', status: 'Active', tagNumber: '' });
    const [editingAssetId, setEditingAssetId] = useState(null);

    const handleFormChange = (e) => {
      setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleFormSubmit = (e) => {
      e.preventDefault();
      if (editingAssetId) {
        setAssets(assets.map(a => a.id === editingAssetId ? { ...a, ...formData } : a));
        setEditingAssetId(null);
      } else {
        const newAsset = { id: Date.now(), ...formData, isAssigned: false };
        setAssets([...assets, newAsset]);
      }
      setFormData({ model: '', type: 'Laptop', status: 'Active', tagNumber: '' });
    };

    const handleEditClick = (id) => {
      const assetToEdit = assets.find(a => a.id === id);
      setEditingAssetId(id);
      setFormData(assetToEdit);
    };

    const handleDeleteClick = (id) => {
      setAssets(assets.filter(a => a.id !== id));
      // Also remove any assignments related to this asset.
      setAssignments(assignments.filter(a => a.asset.id !== id));
    };

    return (
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {editingAssetId ? 'Edit Asset' : 'Add New Asset'}
          </h2>
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="model" className="block text-sm font-medium text-gray-700">Model</label>
              <input id="model" type="text" required value={formData.model} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
            </div>
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700">Type</label>
              <select id="type" required value={formData.type} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200">
                <option value="Laptop">Laptop</option>
                <option value="Monitor">Monitor</option>
                <option value="Keyboard">Keyboard</option>
                <option value="Mouse">Mouse</option>
              </select>
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select id="status" required value={formData.status} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200">
                <option value="Active">Active</option>
                <option value="Under Repair">Under Repair</option>
                <option value="Retired">Retired</option>
              </select>
            </div>
            <div>
              <label htmlFor="tagNumber" className="block text-sm font-medium text-gray-700">Tag Number</label>
              <input id="tagNumber" type="text" required value={formData.tagNumber} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
            </div>
            <button type="submit" className="md:col-span-2 w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200">
              {editingAssetId ? 'Update Asset' : 'Add Asset'}
            </button>
          </form>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Current Assets ({assets.length})</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tag Number</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Model</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assets.map(asset => (
                  <tr key={asset.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.tagNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.model}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.type}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{asset.status}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button onClick={() => handleEditClick(asset.id)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                      <button onClick={() => handleDeleteClick(asset.id)} className="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // A component for the Employees management page.
  const EmployeesPage = () => {
    const [formData, setFormData] = useState({ name: '', department: '', staffId: '' });
    const [editingEmployeeId, setEditingEmployeeId] = useState(null);

    const handleFormChange = (e) => {
      setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleFormSubmit = (e) => {
      e.preventDefault();
      if (editingEmployeeId) {
        setEmployees(employees.map(e => e.id === editingEmployeeId ? { ...e, ...formData } : e));
        setEditingEmployeeId(null);
      } else {
        const newEmployee = { id: Date.now(), ...formData };
        setEmployees([...employees, newEmployee]);
      }
      setFormData({ name: '', department: '', staffId: '' });
    };

    const handleEditClick = (id) => {
      const employeeToEdit = employees.find(e => e.id === id);
      setEditingEmployeeId(id);
      setFormData(employeeToEdit);
    };

    const handleDeleteClick = (id) => {
      setEmployees(employees.filter(e => e.id !== id));
      // Also remove any assignments related to this employee.
      setAssignments(assignments.filter(a => a.employee.id !== id));
    };

    return (
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {editingEmployeeId ? 'Edit Employee' : 'Add New Employee'}
          </h2>
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input id="name" type="text" required value={formData.name} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
            </div>
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-gray-700">Department</label>
              <input id="department" type="text" required value={formData.department} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="staffId" className="block text-sm font-medium text-gray-700">Staff ID</label>
              <input id="staffId" type="text" required value={formData.staffId} onChange={handleFormChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-200" />
            </div>
            <button type="submit" className="md:col-span-2 w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200">
              {editingEmployeeId ? 'Update Employee' : 'Add Employee'}
            </button>
          </form>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Current Employees ({employees.length})</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Staff ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employees.map(employee => (
                  <tr key={employee.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{employee.staffId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button onClick={() => handleEditClick(employee.id)} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                      <button onClick={() => handleDeleteClick(employee.id)} className="text-red-600 hover:text-red-900">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // A component for the Assignments management page.
  const AssignmentsPage = () => {
    const [assetTag, setAssetTag] = useState('');
    const [employeeStaffId, setEmployeeStaffId] = useState('');
    const [assignError, setAssignError] = useState('');

    const formatDate = (d) => new Date(d).toLocaleDateString();

    const handleAssignSubmit = (e) => {
      e.preventDefault();
      if (assetTag && employeeStaffId) {
        const assignedAsset = assets.find(a => a.tagNumber === assetTag);
        const assignedToEmployee = employees.find(emp => emp.staffId === employeeStaffId);
        if (!assignedAsset || assignedAsset.isAssigned) {
          setAssignError('Invalid or already assigned asset tag number.');
          return;
        }
        if (!assignedToEmployee) {
          setAssignError('Invalid employee staff ID.');
          return;
        }
        setAssignError('');

        const now = new Date();
        const assignedDate = formatDate(now);
        const returnDate = 'Unknown';

        const newAssignment = {
          id: Date.now(),
          asset: assignedAsset,
          employee: assignedToEmployee,
          assignedDate,
          returnDate,
          isActive: true
        };

        setAssignments([...assignments, newAssignment]);
        setAssets(assets.map(a => a.id === assignedAsset.id ? { ...a, isAssigned: true } : a));
        setAssetTag('');
        setEmployeeStaffId('');
      }
    };

    const handleUnassignClick = (assignmentId, assetId) => {
      const returned = formatDate(new Date());
      setAssignments(assignments.map(a =>
        a.id === assignmentId ? { ...a, returnDate: returned, isActive: false } : a
      ));
      setAssets(assets.map(a => a.id === assetId ? { ...a, isAssigned: false } : a));
    };

    return (
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Assign Asset</h2>
            {assignError && (
              <div className="md:col-span-2 text-sm text-red-600">{assignError}</div>
            )}

          <form onSubmit={handleAssignSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="asset-tag" className="block text-sm font-medium text-gray-700">Asset Tag Number</label>
              <input id="asset-tag" type="text" required value={assetTag} onChange={(e)=>setAssetTag(e.target.value)} placeholder="e.g., AC-12345" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label htmlFor="employee-staff" className="block text-sm font-medium text-gray-700">Employee Staff ID</label>
              <input id="employee-staff" type="text" required value={employeeStaffId} onChange={(e)=>setEmployeeStaffId(e.target.value)} placeholder="e.g., ST-1001" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div className="md:col-span-2 text-sm text-gray-600">
              Assigned and expected return dates are generated automatically when you click Assign.
            </div>
            <button type="submit" className="md:col-span-2 w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
              Assign Asset
            </button>
          </form>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Current Assignments ({assignments.filter(a => a.isActive).length})</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Return Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assignments.filter(a => a.isActive).map(assignment => (
                  <tr key={assignment.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.asset.type} ({assignment.asset.tagNumber})</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.employee.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.assignedDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.returnDate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button onClick={() => handleUnassignClick(assignment.id, assignment.asset.id)} className="text-red-600 hover:text-red-900">Unassign</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Assignment History ({assignments.filter(a => !a.isActive).length})</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned Date</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Returned</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {assignments.filter(a => !a.isActive).length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-400">No history yet</td>
                  </tr>
                ) : (
                  assignments.filter(a => !a.isActive).map(assignment => (
                    <tr key={assignment.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.asset.type} ({assignment.asset.tagNumber})</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.employee.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.assignedDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{assignment.returnDate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  };

  // A component for the Reports page.
  const ReportsPage = () => {
    const [reportType, setReportType] = useState('all');

    const handleGenerateExcel = () => {
      // Generate a real .xlsx file using SheetJS (xlsx)
      const data = assignments.map(a => ({
        Type: a.asset.type,
        Tag: a.asset.tagNumber,
        Employee: a.employee.name,
        Assigned: a.assignedDate,
        Return: a.returnDate,
        isActive: a.isActive ? 'true' : 'false'
      }));
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Report');
      XLSX.writeFile(wb, 'iems-report.xlsx');
    };

    const handleGeneratePDF = () => {
      alert('PDF generation would happen here (requires a PDF lib or backend).');
    };

    const handleImportExcel = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      // Minimal CSV parser for demo; replace with XLSX parsing as needed
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result;
        if (typeof text !== 'string') return;
        const lines = text.split(/\r?\n/).filter(Boolean);
        const data = lines.slice(1).map(line => line.split(','));
        // Expect columns: Type,Tag,Employee,Assigned,Return (demo only)
        console.log('Imported rows:', data);
        alert('Imported '+data.length+' rows from CSV. (Wire this to state as needed)');
      };
      reader.readAsText(file);
      e.target.value = '';
    };

    return (
      <div className="bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Search & Reporting</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
            <select value={reportType} onChange={(e)=>setReportType(e.target.value)} className="block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
              <option value="all">All Assets</option>
              <option value="assigned">Assigned Only</option>
              <option value="available">Available Only</option>
            </select>
          </div>
          <div />
        </div>

        <div className="flex items-center gap-4">
          <button onClick={handleGenerateExcel} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Generate Excel Report</button>
          <button onClick={handleGeneratePDF} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Generate PDF Report</button>
          <label className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer">
            Import Excel File
            <input type="file" accept=".csv" onChange={handleImportExcel} className="hidden" />
          </label>
        </div>
      </div>
    );
  };

  // The main render logic for the App component.
  let content;
  if (!isLoggedIn) {
    content = <LoginPage />;
  } else if (!isOTPVerified) {
    content = <OTPPage />;
  } else {
    // Auth complete: render selected page (defaults to dashboard set after OTP)
    let pageContent;
    switch (currentPage) {
      case 'dashboard':
        pageContent = <DashboardPage />;
        break;
      case 'assets':
        pageContent = <AssetsPage />;
        break;
      case 'employees':
        pageContent = <EmployeesPage />;
        break;
      case 'assignments':
        pageContent = <AssignmentsPage />;
        break;
      case 'reports':
        pageContent = <ReportsPage />;
        break;
      default:
        pageContent = <DashboardPage />;
    }

    content = (
      <>
        <Sidebar />
        <main className="flex-1 p-6 md:p-10 transition-all duration-300 ease-in-out overflow-y-auto">
          <Header />
          {pageContent}
        </main>
      </>
    );
  }

  // The final returned JSX.
  return (
    <div className="font-sans antialiased min-h-screen flex flex-col md:flex-row" style={{ backgroundImage: `url(${otherImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {content}
    </div>
  );
}

// Don't forget to export the main App component as default.
export default App;
