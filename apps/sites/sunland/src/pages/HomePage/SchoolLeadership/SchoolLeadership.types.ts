import type { Band, LeadershipPerson } from "~utils";

// A leader under a top leader, with the leaders of the divisions below theirs.
export interface SchoolLeaderBranch {
  leader: LeadershipPerson;
  team: LeadershipPerson[];
}

// A top leader (the principal) and the branches under them, in the order of the divisions chart.
export interface SchoolLeaderGroup {
  leader: LeadershipPerson;
  branches: SchoolLeaderBranch[];
}

export interface SchoolLeadershipProps {
  groups: SchoolLeaderGroup[];
  band?: Band;
}
