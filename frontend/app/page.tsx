'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const API_URL = 'http://localhost:5001/api/students';

export default function StudentManagement() {
  const router = useRouter();
  const [students, setStudents] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    dob: '',
    course: '',
    status: 'Active'
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn');
    if (!loggedIn) {
      router.push('/login');
    } else {
      fetchStudents();
    }
  }, [search, page]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_URL}?search=${search}&page=${page}`);
      setStudents(res.data);
    } catch (err) {
      console.error('Fetch Error:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    resetForm();
    setIsEditing(false);
    setIsFormOpen(true);
  };

  const openEditModal = (student: any) => {
    setIsEditing(true);
    setCurrentId(student.id);
    setFormData({
      full_name: student.full_name,
      email: student.email,
      phone: student.phone,
      dob: student.dob ? student.dob.split('T')[0] : '',
      course: student.course,
      status: student.status
    });
    setIsFormOpen(true);
  };

  const openDeleteModal = (id: number) => {
    setCurrentId(id);
    setIsDeleteModalOpen(true);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${currentId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setIsFormOpen(false);
      fetchStudents();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Operation Failed');
    }
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`${API_URL}/${currentId}`);
      setIsDeleteModalOpen(false);
      fetchStudents();
    } catch {
      alert('Delete Failed');
    }
  };

  const resetForm = () => {
    setFormData({
      full_name: '',
      email: '',
      phone: '',
      dob: '',
      course: '',
      status: 'Active'
    });
  };

  return (
    <div style={containerStyle}>
      
      <div style={headerStyle}>
        <div>
          <h1 style={{ margin: 0, fontSize: '26px' }}>PSD Student Management</h1>
          <small style={{ opacity: 0.85 }}>We Digitalize Your Future</small>
        </div>
        <button onClick={handleLogout} style={logoutBtnStyle}>Logout</button>
      </div>

      <div style={cardStyle}>
        
        <div style={topActionsStyle}>
          <input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={searchInputStyle}
          />
          <button onClick={openAddModal} style={addBtnStyle}>+ Add Student</button>
        </div>

        <table style={tableStyle}>
          <thead>
            <tr style={theadStyle}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Course</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={trStyle}>
                <td style={tdStyle}><strong>{s.full_name}</strong></td>
                <td style={tdStyle}>{s.email}</td>
                <td style={tdStyle}>{s.phone}</td>
                <td style={tdStyle}>{s.course}</td>
                <td style={tdStyle}>
                  <span style={s.status === 'Active' ? statusActiveStyle : statusInactiveStyle}>
                    {s.status}
                  </span>
                </td>
                <td style={tdStyle}>
                  <button onClick={() => openEditModal(s)} style={actionEditBtn}>Edit</button>
                  <button onClick={() => openDeleteModal(s.id)} style={actionDeleteBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={paginationStyle}>
          <button onClick={() => setPage(p => Math.max(p - 1, 1))} disabled={page === 1} style={pageBtn}>Previous</button>
          <span style={{ margin: '0 15px', fontWeight: 'bold' }}>Page {page}</span>
          <button onClick={() => setPage(p => p + 1)} style={pageBtn}>Next</button>
        </div>

      </div>

      {isFormOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={modalHeaderStyle}>
              <h3>{isEditing ? 'Edit Student' : 'Add Student'}</h3>
              <button onClick={() => setIsFormOpen(false)} style={closeBtnStyle}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={formGridStyle}>
                {['full_name','email','phone','dob','course'].map((field) => (
                  <div key={field} style={inputGroup}>
                    <label>{field.replace('_',' ').toUpperCase()}</label>
                    <input
                      name={field}
                      type={field === 'dob' ? 'date' : field === 'email' ? 'email' : 'text'}
                      value={(formData as any)[field]}
                      onChange={handleChange}
                      required
                      style={modalInput}
                    />
                  </div>
                ))}
                <div style={inputGroup}>
                  <label>Status</label>
                  <select name="status" value={formData.status} onChange={handleChange} style={modalInput}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div style={modalFooterStyle}>
                <button type="button" onClick={() => setIsFormOpen(false)} style={cancelBtn}>Cancel</button>
                <button type="submit" style={saveBtn}>
                  {isEditing ? 'Update Student' : 'Save Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteModalOpen && (
        <div style={modalOverlayStyle}>
          <div style={{ ...modalContentStyle, width: '400px', textAlign: 'center' }}>
            <h2 style={{ color: '#dc2626' }}>Confirm Deletion</h2>
            <p>Are you sure you want to delete this record?</p>
            <div style={{ marginTop: '20px' }}>
              <button onClick={() => setIsDeleteModalOpen(false)} style={cancelBtn}>Cancel</button>
              <button onClick={confirmDelete} style={deleteBtn}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const containerStyle: any = {
  padding: '40px',
  backgroundColor: '#f1f5f9',
  minHeight: '100vh',
  fontFamily: 'Inter, sans-serif'
};

const headerStyle: any = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '30px',
  padding: '20px 35px',
  borderRadius: '14px',
  background: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
  color: 'white',
  boxShadow: '0 10px 30px rgba(37,99,235,0.3)'
};

const cardStyle: any = {
  backgroundColor: 'white',
  padding: '35px',
  borderRadius: '16px',
  boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
  borderTop: '6px solid #2563eb'
};

const topActionsStyle: any = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '25px'
};

const searchInputStyle: any = {
  width: '350px',
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #cbd5e1'
};

const addBtnStyle: any = {
  backgroundColor: '#2563eb',
  color: 'white',
  border: 'none',
  padding: '12px 22px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const logoutBtnStyle: any = {
  backgroundColor: 'white',
  color: '#1e3a8a',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const tableStyle: any = { width: '100%', borderCollapse: 'collapse' };
const theadStyle: any = { backgroundColor: '#f8fafc' };
const thStyle: any = { padding: '15px', textTransform: 'uppercase', fontSize: '13px', color: '#64748b' };
const trStyle: any = { borderBottom: '1px solid #e2e8f0' };
const tdStyle: any = { padding: '15px', fontSize: '14px' };

const statusActiveStyle: any = { backgroundColor: '#dcfce7', color: '#166534', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' };
const statusInactiveStyle: any = { backgroundColor: '#fee2e2', color: '#991b1b', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' };

const actionEditBtn: any = { border: 'none', background: '#e0f2fe', padding: '8px 12px', borderRadius: '6px', marginRight: '5px', cursor: 'pointer' };
const actionDeleteBtn: any = { border: 'none', background: '#fee2e2', padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' };

const modalOverlayStyle: any = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' };
const modalContentStyle: any = { backgroundColor: 'white', padding: '30px', borderRadius: '15px', width: '600px' };
const modalHeaderStyle: any = { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' };
const closeBtnStyle: any = { background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer' };
const formGridStyle: any = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' };
const inputGroup: any = { display: 'flex', flexDirection: 'column', gap: '5px' };
const modalInput: any = { padding: '10px', borderRadius: '6px', border: '1px solid #ddd' };
const modalFooterStyle: any = { marginTop: '25px', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', gap: '10px' };
const cancelBtn: any = { padding: '10px 20px', borderRadius: '8px', border: '1px solid #ddd', background: 'white', cursor: 'pointer' };
const saveBtn: any = { padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#2563eb', color: 'white', fontWeight: 'bold', cursor: 'pointer' };
const deleteBtn: any = { padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#dc2626', color: 'white', fontWeight: 'bold', cursor: 'pointer' };
const paginationStyle: any = { marginTop: '25px', display: 'flex', justifyContent: 'center', alignItems: 'center' };
const pageBtn: any = { padding: '8px 16px', borderRadius: '6px', border: '1px solid #ddd', background: 'white', cursor: 'pointer' };
