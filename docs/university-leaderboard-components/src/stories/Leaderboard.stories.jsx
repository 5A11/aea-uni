import React from "react";
import LeaderBoard from "../pages/leaderboard";

export default {
  title: "Pages/Leaderboard",
  component: LeaderBoard,
  argTypes: {},
};

const Template = (args) => <LeaderBoard {...args} />;

export const Leaderboard = Template.bind({});
Leaderboard.args = {};
