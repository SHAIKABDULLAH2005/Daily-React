import React from 'react';
import Link from './Link';
import { students } from '../data/data';

const User = () => {
  return (
    <div>
      <table border={1} className="student-table">
        <Link
          rollNo="Roll Number"
          name="Name"
          grade="Grade"
          subjects="Subjects"
        />
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td>{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.grade}</td>
              <td>
                <ul>
                  {student.subjects.map((subject, subIndex) => (
                    <li key={subIndex}>{subject}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default User;
