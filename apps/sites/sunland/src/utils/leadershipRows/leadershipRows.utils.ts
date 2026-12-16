import type { LeadershipRow, LeadershipRowSource } from "./leadershipRows.types";

export const toLeadershipRow = ({ division, leaderPersonId, depth, parentDivisionId }: LeadershipRowSource): LeadershipRow => ({
  divisionId: division.id,
  divisionName: division.name,
  depth,
  parentDivisionId,
  alsoLeads: [],
  leader: {
    id: leaderPersonId,
    honorific: division.leaderHonorific,
    fullName: division.leaderFullName ?? "",
    title: division.leaderTitle,
    imagePath: division.imagePath,
    imageAlt: division.imageAlt,
    imagePosition: division.imagePosition,
  },
});
