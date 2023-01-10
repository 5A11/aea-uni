import React from "react";

const TableHeaderItem = ({ label }) => {
  return (
    <th className="px-6 align-middle border border-solid py-3 text-xs uppercase border-l-0 border-r-0 border-t-0 whitespace-nowrap font-medium text-center">
      {label}
    </th>
  );
};

const TableItem = ({ children }) => {
  return (
    <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-xs whitespace-nowrap p-4 text-center">
      {children}
    </td>
  );
};

const BadgeImage = ({ src }) => {
  return (
    <img
      src={src}
      alt="badge"
      className="w-8 h-8 rounded-full border-2 border-blueGray-50 shadow -m-1"
    />
  );
};

const LeaderBoard = () => {
  return (
    <div className="block w-full overflow-x-auto w-full">
      <table className="items-center w-full bg-transparent border-collapse w-full text-center">
        <thead>
          <tr>
            <TableHeaderItem label="Wallet ID" />
            <TableHeaderItem label="Badges" />
            <TableHeaderItem label="Total Score" />
          </tr>
        </thead>
        <tbody>
          <tr>
            <TableItem>
              <p>sdlk4sdf44kllsda3454a4354</p>
            </TableItem>
            <TableItem>
              <div className="flex justify-center">
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-1-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-2-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-3-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-4-470x470.png" />
              </div>
            </TableItem>
            <TableItem>300</TableItem>
          </tr>
          <tr>
            <TableItem>
              <p>sdlk4sdf44kllsda3454a4354</p>
            </TableItem>
            <TableItem>
              <div className="flex justify-center">
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-1-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-2-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-3-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-4-470x470.png" />
              </div>
            </TableItem>
            <TableItem>300</TableItem>
          </tr>
          <tr>
            <TableItem>
              <p>sdlk4sdf44kllsda3454a4354</p>
            </TableItem>
            <TableItem>
              <div className="flex justify-center">
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-1-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-2-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-3-800x800.jpg" />
                <BadgeImage src="https://demos.creative-tim.com/notus-js/assets/img/team-4-470x470.png" />
              </div>
            </TableItem>
            <TableItem>300</TableItem>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default LeaderBoard;
