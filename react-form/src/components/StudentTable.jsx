import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {deleteStudent} from '../redux/studentSlice';
import {setEditingStudent} from '../redux/studentSlice';

export default function StudentTable () {
  const dispatch = useDispatch ();
  const {students, searchKeyword} = useSelector (s => s.student);

  const kw = (searchKeyword || '').toLowerCase ();
  const filtered = students.filter (
    s =>
      String (s.id).includes (kw) ||
      s.name.toLowerCase ().includes (kw) ||
      s.email.toLowerCase ().includes (kw)
  );

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>Mã SV</th>
          <th>Họ tên</th>
          <th>SĐT</th>
          <th>Email</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {filtered.length === 0
          ? <tr>
              <td colSpan="5" style={{textAlign: 'center'}}>
                Không có dữ liệu
              </td>
            </tr>
          : filtered.map (sv => (
              <tr key={sv.id}>
                <td>{sv.id}</td>
                <td>{sv.name}</td>
                <td>{sv.phone}</td>
                <td>{sv.email}</td>
                <td>
                  <button
                    className="btn btn-edit"
                    type="button"
                    onClick={() => dispatch (setEditingStudent (sv))}
                  >
                    Sửa
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => {
                      if (confirm (`Bạn có chắc muốn xóa ${sv.name}?`))
                        dispatch (deleteStudent (sv.id));
                    }}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
      </tbody>
    </table>
  );
}
