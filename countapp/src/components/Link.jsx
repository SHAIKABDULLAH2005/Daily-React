import React from 'react';

const Link = ({ rollNo, name, grade, subjects }) => {
  return (
    <Link>
      <tr>
        <th>{rollNo}</th>
        <th>{name}</th>
        <th>{grade}</th>
        <th>{subjects}</th>
      </tr>
    </Link>
  );
};

export default Link;
