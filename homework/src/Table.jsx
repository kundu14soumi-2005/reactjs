import React from "react";

function Table() {
  return (
    <div>
      <h3>Table Component says:</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Soumi</td>
            <td>Btech</td>
            <td>90</td>
          </tr>
          <tr>
            <td>Sudipta</td>
            <td>Btech</td>
            <td>84</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Table;
