import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { add_student, get_students, patch_student } from './service/student.app';

const EMPTY_FORM = { name: '', course: '', year: '', profileImage: null };

function Icon({ name }) {
  const paths = {
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></>,
    refresh: <><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    arrow: <><path d="M5 12h14M12 5l7 7-7 7"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">{paths[name] || paths.users}</svg>;
}

function App() {
  const [page, setPage] = useState('home');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);
  const [search, setSearch] = useState('');
  const [createForm, setCreateForm] = useState(EMPTY_FORM);
  const [patchForm, setPatchForm] = useState({ id: '', ...EMPTY_FORM });

  const showNotice = (type, message) => {
    setNotice({ type, message });
    window.setTimeout(() => setNotice(null), 4500);
  };

  const loadStudents = async () => {
    setLoading(true);
    try {
      const result = await get_students();
      setStudents(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      showNotice('error', error.message || 'Could not load students. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return students;
    return students.filter((student) =>
      [student.name, student.course, student._id].some((value) => String(value || '').toLowerCase().includes(query)),
    );
  }, [students, search]);

  const openPatch = (student = null) => {
    setPatchForm({
      id: student?._id || '',
      name: '',
      course: '',
      year: '',
      profileImage: null,
    });
    setPage('patch');
  };

  const submitCreate = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await add_student(createForm);
      showNotice('success', 'Student created successfully.');
      setCreateForm(EMPTY_FORM);
      await loadStudents();
      setPage('students');
    } catch (error) {
      showNotice('error', error.message || 'Could not create student.');
    } finally {
      setSaving(false);
    }
  };

  const submitPatch = async (event) => {
    event.preventDefault();
    if (!patchForm.id.trim()) {
      showNotice('error', 'Enter the student MongoDB ID.');
      return;
    }
    if (!patchForm.name && !patchForm.course && !patchForm.year && !patchForm.profileImage) {
      showNotice('error', 'Enter at least one field to update.');
      return;
    }
    setSaving(true);
    try {
      await patch_student(patchForm.id.trim(), patchForm);
      showNotice('success', 'Student updated successfully.');
      setPatchForm({ id: '', ...EMPTY_FORM });
      await loadStudents();
      setPage('students');
    } catch (error) {
      showNotice('error', error.message || 'Could not update student.');
    } finally {
      setSaving(false);
    }
  };

  const updateCreateField = (field, value) => setCreateForm((current) => ({ ...current, [field]: value }));
  const updatePatchField = (field, value) => setPatchForm((current) => ({ ...current, [field]: value }));

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Icon name="users" /></div>
          <div><strong>StudentHub</strong><span>Management Portal</span></div>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          <button className={page === 'home' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('home')}><span className="nav-symbol">⌂</span> Dashboard</button>
          <button className={page === 'students' ? 'nav-item active' : 'nav-item'} onClick={() => { setPage('students'); loadStudents(); }}><Icon name="users" /> Display Students</button>
          <button className={page === 'create' ? 'nav-item active' : 'nav-item'} onClick={() => setPage('create')}><Icon name="plus" /> Create Student</button>
          <button className={page === 'patch' ? 'nav-item active' : 'nav-item'} onClick={() => openPatch()}><Icon name="edit" /> Update Student</button>
        </nav>
        <div className="sidebar-bottom"><div className="api-dot" /> API connection <span>localhost:3000</span></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {page === 'home' ? 'Dashboard' : page === 'students' ? 'Students' : page === 'create' ? 'Create Student' : 'Update Student'}</div>
          <button className="refresh-button" onClick={loadStudents} disabled={loading}><Icon name="refresh" /> <span>Refresh data</span></button>
        </header>

        <div className="content">
          {notice && <div className={`notice ${notice.type}`}><span>{notice.type === 'success' ? '✓' : '!'}</span>{notice.message}<button onClick={() => setNotice(null)} aria-label="Dismiss"><Icon name="close" /></button></div>}

          {page === 'home' && (
            <>
              <section className="welcome-block">
                <div><div className="eyebrow">STUDENT ADMINISTRATION</div><h1>Good day. <span>Welcome back.</span></h1><p>Manage student records, create profiles and update information from one place.</p></div>
                <div className="welcome-art"><div className="art-circle">S</div><div className="art-mini">✦</div></div>
              </section>
              <section className="stats-grid">
                <div className="stat-card"><div className="stat-icon blue"><Icon name="users" /></div><div><span>Total students</span><strong>{students.length}</strong></div><small>Records in database</small></div>
                <div className="stat-card"><div className="stat-icon green"><Icon name="image" /></div><div><span>Profiles with images</span><strong>{students.filter((student) => student.profileImage).length}</strong></div><small>Cloudinary image records</small></div>
              </section>
              <section className="section-heading"><div><div className="eyebrow">QUICK ACTIONS</div><h2>What would you like to do?</h2><p>Choose an action to get started.</p></div></section>
              <section className="action-grid">
                <button className="action-card" onClick={() => { setPage('students'); loadStudents(); }}><div className="action-icon blue"><Icon name="users" /></div><div className="action-copy"><h3>Display Students</h3><p>Browse all student records, view profile images and find a student by name or ID.</p><span>View records <Icon name="arrow" /></span></div></button>
                <button className="action-card" onClick={() => setPage('create')}><div className="action-icon green"><Icon name="plus" /></div><div className="action-copy"><h3>Create Student</h3><p>Add a new student with their name, course, year and optional profile image.</p><span>Create record <Icon name="arrow" /></span></div></button>
                <button className="action-card" onClick={() => openPatch()}><div className="action-icon purple"><Icon name="edit" /></div><div className="action-copy"><h3>Update Student</h3><p>Use the student's MongoDB ID to change only the details you choose.</p><span>Update record <Icon name="arrow" /></span></div></button>
              </section>
              <section className="recent-panel"><div className="panel-heading"><div><h3>Recently available records</h3><p>Latest students returned by your API</p></div><button className="text-button" onClick={() => { setPage('students'); loadStudents(); }}>View all <Icon name="arrow" /></button></div>
                {students.length === 0 ? <div className="empty-small">{loading ? 'Loading student records…' : 'No student records found yet.'}</div> : students.slice(0, 3).map((student) => <StudentRow key={student._id} student={student} onEdit={() => openPatch(student)} />)}
              </section>
            </>
          )}

          {page === 'students' && (
            <>
              <PageTitle eyebrow="STUDENT DIRECTORY" title="All students" subtitle="View and manage the student records stored in your database." />
              <section className="directory-panel">
                <div className="directory-toolbar"><div className="search-box"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, course or ID…" /></div><button className="primary-button" onClick={() => setPage('create')}><Icon name="plus" /> Add student</button></div>
                {loading ? <div className="empty-state">Loading students…</div> : filteredStudents.length === 0 ? <div className="empty-state"><div className="empty-icon"><Icon name="users" /></div><h3>No students found</h3><p>Try another search or create a new student record.</p><button className="primary-button" onClick={() => setPage('create')}><Icon name="plus" /> Create student</button></div> : <div className="student-list">{filteredStudents.map((student) => <StudentCard key={student._id} student={student} onEdit={() => openPatch(student)} />)}</div>}
              </section>
            </>
          )}

          {page === 'create' && (
            <>
              <PageTitle eyebrow="NEW RECORD" title="Create a student" subtitle="Enter the student's details. You can also upload a profile image." />
              <form className="form-panel" onSubmit={submitCreate}>
                <div className="form-section-title"><div className="form-icon green"><Icon name="plus" /></div><div><h3>Student information</h3><p>Fields marked with * are required.</p></div></div>
                <div className="form-grid">
                  <FormField label="Full name *" hint="Enter at least 2 characters"><input required minLength="2" value={createForm.name} onChange={(event) => updateCreateField('name', event.target.value)} placeholder="e.g. Shiva Ram" /></FormField>
                  <FormField label="Course *"><input required value={createForm.course} onChange={(event) => updateCreateField('course', event.target.value)} placeholder="e.g. AIML" /></FormField>
                  <FormField label="Year *"><select required value={createForm.year} onChange={(event) => updateCreateField('year', event.target.value)}><option value="">Select year</option>{[1, 2, 3, 4].map((year) => <option key={year} value={year}>Year {year}</option>)}</select></FormField>
                  <ImageField file={createForm.profileImage} onChange={(file) => updateCreateField('profileImage', file)} />
                </div>
                <div className="form-actions"><button type="button" className="secondary-button" onClick={() => { setCreateForm(EMPTY_FORM); setPage('home'); }}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Creating…' : 'Create student'} <Icon name="arrow" /></button></div>
              </form>
            </>
          )}

          {page === 'patch' && (
            <>
              <PageTitle eyebrow="EDIT RECORD" title="Update student details" subtitle="Enter the MongoDB ID, then fill only the fields you want to change." />
              <form className="form-panel" onSubmit={submitPatch}>
                <div className="form-section-title"><div className="form-icon purple"><Icon name="edit" /></div><div><h3>Find student and choose changes</h3><p>Leave any field blank to keep its current value.</p></div></div>
                <div className="form-grid">
                  <FormField label="Student MongoDB ID *" className="full-field" hint="Paste the _id value from your student record"><input required value={patchForm.id} onChange={(event) => updatePatchField('id', event.target.value)} placeholder="e.g. 6b0e5a3634bb0f485775b0bc" /></FormField>
                  <FormField label="New name" hint="Leave blank to keep the current name"><input value={patchForm.name} onChange={(event) => updatePatchField('name', event.target.value)} placeholder="Enter new name" /></FormField>
                  <FormField label="New course" hint="Leave blank to keep the current course"><input value={patchForm.course} onChange={(event) => updatePatchField('course', event.target.value)} placeholder="Enter new course" /></FormField>
                  <FormField label="New year" hint="Leave blank to keep the current year"><select value={patchForm.year} onChange={(event) => updatePatchField('year', event.target.value)}><option value="">Keep current year</option>{[1, 2, 3, 4].map((year) => <option key={year} value={year}>Year {year}</option>)}</select></FormField>
                  <ImageField file={patchForm.profileImage} onChange={(file) => updatePatchField('profileImage', file)} optionalLabel="New profile image (optional)" />
                </div>
                <div className="patch-note"><strong>PATCH behaviour:</strong> Only the fields you fill in will be sent to the API. Blank fields are not included in the update.</div>
                <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setPage('home')}>Cancel</button><button className="primary-button" disabled={saving}>{saving ? 'Updating…' : 'Update student'} <Icon name="arrow" /></button></div>
              </form>
            </>
          )}
        </div>
        <footer className="footer"><span>StudentHub · Student Management System</span><span>Connected API · localhost:3000</span></footer>
      </main>
    </div>
  );
}

function PageTitle({ eyebrow, title, subtitle }) {
  return <div className="page-title"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>;
}

function FormField({ label, hint, className = '', children }) {
  return <label className={`form-field ${className}`}><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>;
}

function ImageField({ file, onChange, optionalLabel = 'Profile image (optional)' }) {
  return <div className="form-field"><span>{optionalLabel}</span><label className="upload-box"><input type="file" accept="image/*" onChange={(event) => onChange(event.target.files?.[0] || null)} /><span className="upload-icon"><Icon name="image" /></span><span className="upload-text"><strong>{file ? file.name : 'Choose an image'}</strong><small>{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : 'JPG, PNG or WEBP'}</small></span><span className="browse-button">Browse</span></label><small>Image uploads are sent as multipart form-data.</small></div>;
}

function StudentRow({ student, onEdit }) {
  return <div className="student-row"><Avatar student={student} /><div className="student-main"><strong>{student.name}</strong><span>{student.course} · Year {student.year}</span></div><span className="student-id">{student._id}</span><button className="icon-button" onClick={onEdit} title="Update student"><Icon name="edit" /></button></div>;
}

function StudentCard({ student, onEdit }) {
  return <article className="student-card"><Avatar student={student} large /><div className="student-card-info"><div className="student-name-line"><h3>{student.name}</h3><span className="year-pill">Year {student.year}</span></div><p>{student.course}</p><small>ID: {student._id}</small></div><button className="secondary-button compact" onClick={onEdit}><Icon name="edit" /> Update</button></article>;
}

function Avatar({ student, large = false }) {
  return <div className={`avatar ${large ? 'large' : ''}`}>{student.profileImage ? <img src={student.profileImage} alt={`${student.name} profile`} /> : <span>{(student.name || 'S').trim().charAt(0).toUpperCase()}</span>}</div>;
}

export default App;
