import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchKeyword } from "../redux/studentSlice";

export default function SearchBar() {
  const dispatch = useDispatch();
  const keyword = useSelector(s => s.student.searchKeyword);

  return (
    <div style={{ margin: "12px 0" }}>
      <input
        value={keyword}
        onChange={e => dispatch(setSearchKeyword(e.target.value))}
        placeholder="Tìm kiếm theo mã / tên / email..."
        className="search-input"
      />
    </div>
  );
}
