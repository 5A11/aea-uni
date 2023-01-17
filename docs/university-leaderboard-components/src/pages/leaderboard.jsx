import React from "react";
import { useLoaderData } from "react-router-dom";
import { getBadge } from "../utils/get-badge";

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

const BadgeImage = ({ src, alt }) => {
  const imgUrl = getBadge(src);

  if (imgUrl === "") return <></>;

  return (
    <img
      src={imgUrl}
      alt={`${alt} badge`}
      className="w-8 h-8 rounded-full shadow -m-1"
    />
  );
};

const LeaderBoard = () => {
  const leaderBoardData = useLoaderData();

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
          {leaderBoardData?.data.map((item) => (
            <tr key={item.walletAddress}>
              <TableItem>
                <p>{item.walletAddress}</p>
              </TableItem>
              <TableItem>
                <div className="flex justify-center">
                  {item.badges.map((badge, key) => (
                    <BadgeImage src={badge} alt={badge} key={key} />
                  ))}
                </div>
              </TableItem>
              <TableItem>{item.score}</TableItem>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderBoard;
