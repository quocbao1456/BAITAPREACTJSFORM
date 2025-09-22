import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
  addStudent,
  updateStudent,
  setEditingStudent,
} from '../redux/studentSlice';

export default function StudentForm () {
  const dispatch = useDispatch ();
  const editingStudent = useSelector (state => state.student.editingStudent);

  const [form, setForm] = useState ({id: '', name: '', phone: '', email: ''});
  const [errors, setErrors] = useState ({});

  useEffect (
    () => {
      if (editingStudent) {
        setForm ({...editingStudent});
      } else {
        setForm ({id: '', name: '', phone: '', email: ''});
      }
    },
    [editingStudent]
  );

  const validate = () => {
    const e = {};
    if (!form.name || !form.name.trim ()) e.name = 'Họ tên không được để trống';
    if (!form.phone || !form.phone.trim ())
      e.phone = 'Số điện thoại không được để trống';
    else if (!/^\d{9,12}$/.test (form.phone))
      e.phone = 'Số điện thoại không hợp lệ (9-12 chữ số)';
    if (!form.email || !form.email.trim ())
      e.email = 'Email không được để trống';
    else if (!/^\S+@\S+\.\S+$/.test (form.email))
      e.email = 'Email không hợp lệ';
    setErrors (e);
    return Object.keys (e).length === 0;
  };

  const handleSubmit = ev => {
    ev.preventDefault ();
    if (!validate ()) return;

    if (editingStudent) {
      const payload = {...form, id: Number (form.id)};
      dispatch (updateStudent (payload));
    } else {
      const idVal = form.id ? Number (form.id) : Date.now ();
      const newStudent = {...form, id: idVal};
      dispatch (addStudent (newStudent));
    }

    // reset form
    setForm ({id: '', name: '', phone: '', email: ''});
    setErrors ({});
  };

  const handleCancel = () => {
    dispatch (setEditingStudent (null));
  };

  return (
    <div className="card">
      <h3>Thông tin sinh viên</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label>Mã SV</label>
          <input
            value={form.id}
            onChange={e => setForm ({...form, id: e.target.value})}
            placeholder="Nhập mã (để trống sẽ tự tạo)"
            disabled={!!editingStudent}
          />
        </div>

        <div className="form-group">
          <label>Họ tên</label>
          <input
            value={form.name}
            onChange={e => setForm ({...form, name: e.target.value})}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label>Số điện thoại</label>
          <input
            value={form.phone}
            onChange={e => setForm ({...form, phone: e.target.value})}
          />
          {errors.phone && <div className="error">{errors.phone}</div>}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            value={form.email}
            onChange={e => setForm ({...form, email: e.target.value})}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-add">
            {editingStudent ? 'Cập nhật' : 'Thêm sinh viên'}
          </button>
          {editingStudent &&
            <button
              type="button"
              className="btn btn-cancel"
              onClick={handleCancel}
            >
              Hủy
            </button>}
        </div>
      </form>
    </div>
  );
}
